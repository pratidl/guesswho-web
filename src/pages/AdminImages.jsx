import React, { useMemo, useState, useEffect } from 'react';
import { CATEGORIES, FAMOUS_PEOPLE, getAllPeopleWithOverrides } from '../data/people.js';
import { newPeople } from '../data/people_new.js';
import { ref, onValue, set, update } from 'firebase/database';
import { db } from '../services/firebaseService.js';
import { Search, Save, RotateCcw, ExternalLink, ArrowLeft, Download, LogIn, LogOut, ShieldCheck, RefreshCw } from 'lucide-react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../services/firebaseService.js';

// FAMOUS_PEOPLE is the data shipped with this build. The game list already
// contains cached overrides and filters duplicate names, so never sync from it.
function planHintSync(cloud) {
  const changes = {};
  const previous = {};
  let invalid = 0;
  const ids = new Set();
  for (const { id, name, hints } of FAMOUS_PEOPLE) {
    if (!/^person_[0-9]+$/.test(id) || ids.has(id) ||
        !Array.isArray(hints) || hints.length !== 3 ||
        hints.some(hint => typeof hint !== 'string' || !hint.trim())) {
      invalid++;
      continue;
    }
    ids.add(id);
    const old = cloud[id]?.hints;
    if (Array.isArray(old) && old.length === 3 && hints.every((hint, i) => old[i] === hint)) continue;
    changes[id + '/hints'] = hints;
    if (old != null) previous[id] = { name, hints: old };
  }
  return { changes, previous, invalid, count: Object.keys(changes).length, replaced: Object.keys(previous).length };
}

export default function AdminImages({ onNavigate }) {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || '').split(',').map(v => v.trim().toLowerCase()).filter(Boolean);
  const isAdmin = Boolean(user?.email && adminEmails.includes(user.email.toLowerCase()));

  useEffect(() => {
    if (!auth) { setAuthReady(true); return undefined; }
    return onAuthStateChanged(auth, (nextUser) => { setUser(nextUser); setAuthReady(true); });
  }, []);

  const handleLogin = async (event) => {
    event.preventDefault(); setAuthError(''); setAuthBusy(true);
    try {
      if (!auth) throw new Error('Firebase Auth belum terkonfigurasi.');
      const result = await signInWithEmailAndPassword(auth, email.trim(), password);
      const allowed = adminEmails.includes((result.user.email || '').toLowerCase());
      if (!allowed) { await signOut(auth); throw new Error('Email ini tidak terdaftar sebagai admin.'); }
      setPassword('');
    } catch (error) { setAuthError(error.code === 'auth/invalid-credential' ? 'Email atau password salah.' : (error.message || 'Login gagal.')); }
    finally { setAuthBusy(false); }
  };

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [revision, setRevision] = useState(0);
  const people = useMemo(() => getAllPeopleWithOverrides(), [revision]);
  const [cloud, setCloud] = useState({});
  const [edits, setEdits] = useState({});
  const [suggestions, setSuggestions] = useState({});
  const [connected, setConnected] = useState(false);
  const [syncBusy, setSyncBusy] = useState(false);
  const [syncMessage, setSyncMessage] = useState('');
  const plan = useMemo(() => planHintSync(cloud), [cloud]);
  const dirty = Object.keys(edits).length > 0;
  const drafts = useMemo(() => {
    const result = { ...cloud };
    for (const [id, fields] of Object.entries(edits)) result[id] = { ...cloud[id], ...fields };
    return result;
  }, [cloud, edits]);
  const urls = useMemo(() => {
    const result = { ...suggestions };
    for (const [id, data] of Object.entries(drafts)) {
      if (data?.imageUrl != null && !(id in suggestions)) result[id] = data.imageUrl;
      if (edits[id]?.imageUrl !== undefined) result[id] = edits[id].imageUrl;
    }
    return result;
  }, [drafts, edits, suggestions]);
  const [failed, setFailed] = useState({});
  const [loaded, setLoaded] = useState({});
  const [fallbackTried, setFallbackTried] = useState({});
  const [savedMessage, setSavedMessage] = useState('');
  const [cloudReady, setCloudReady] = useState(false);
  const [cloudBusy, setCloudBusy] = useState(false);
  const [newPerson, setNewPerson] = useState({ name: '', category: 'other', nationality: '', profession: '', imageUrl: '', hints: '', acceptedAnswers: '' });
  const [customPeople, setCustomPeople] = useState(() => { try { return JSON.parse(localStorage.getItem('guesswho_custom_people') || '[]'); } catch { return []; } });
  const [addBusy, setAddBusy] = useState(false);
  const addPerson = async (event) => {
    event.preventDefault();
    if (!newPerson.name.trim()) return;
    const person = { id: `custom_${Date.now()}`, name: newPerson.name.trim(), category: newPerson.category, nationality: newPerson.nationality.trim() || 'Tidak diketahui', profession: newPerson.profession.trim() || 'Tokoh publik', wikiTitle: newPerson.name.trim().replace(/\s+/g, '_'), imageUrl: newPerson.imageUrl.trim(), imageSource: 'URL admin', hints: lineArray(newPerson.hints), acceptedAnswers: lineArray(newPerson.acceptedAnswers || newPerson.name) };
    if (person.hints.length !== 3) { setSavedMessage('Isi tepat 3 petunjuk, satu per baris.'); return; }
    const next = [...customPeople, person]; setAddBusy(true);
    try { if (!db) throw new Error('Firebase Database belum terkonfigurasi.'); await set(ref(db, 'adminOverrides/customPeople'), next); setCustomPeople(next); localStorage.setItem('guesswho_custom_people', JSON.stringify(next)); setRevision(v => v + 1); setNewPerson({ name: '', category: 'other', nationality: '', profession: '', imageUrl: '', hints: '', acceptedAnswers: '' }); setSavedMessage('Tokoh baru berhasil disimpan ke Firebase.'); } catch (error) { setSavedMessage(`Gagal menambah tokoh: ${error.message}`); } finally { setAddBusy(false); }
  };

  useEffect(() => {
    setCloudReady(false);
    setConnected(false);
    setEdits({});
    setSuggestions({});
    if (!db || !isAdmin) return undefined;
    const stopConnection = onValue(ref(db, '.info/connected'), snapshot => setConnected(snapshot.val() === true));
    const stopPeople = onValue(ref(db, 'adminOverrides/people'), (snapshot) => {
      const data = snapshot.val() || {};
      setCloud(data);
      const images = Object.fromEntries(Object.entries(data).filter(([, v]) => v?.imageUrl).map(([id, v]) => [id, v.imageUrl]));
      try {
        localStorage.setItem('guesswho_people_overrides', JSON.stringify(data));
        localStorage.setItem('guesswho_image_overrides', JSON.stringify(images));
      } catch {
        setSavedMessage('Penyimpanan browser penuh. Data Firebase tetap ditampilkan di halaman ini.');
      }
      setRevision(v => v + 1);
      setCloudReady(true);
    }, (error) => {
      setCloudReady(false);
      setSavedMessage(`Gagal membaca data Firebase. ${error.message}`);
    });
    return () => { stopConnection(); stopPeople(); };
  }, [isAdmin]);

  useEffect(() => { if (!db || !isAdmin) return undefined; return onValue(ref(db, 'adminOverrides/customPeople'), snapshot => { const value = snapshot.val(); const list = Array.isArray(value) ? value : (value && typeof value === 'object' ? Object.values(value) : []); setCustomPeople(list); localStorage.setItem('guesswho_custom_people', JSON.stringify(list)); setRevision(v => v + 1); }); }, [isAdmin]);

  const updateDraft = (id, field, value) => setEdits(prev => ({ ...prev, [id]: { ...(prev[id] || {}), [field]: value } }));
  // Keep textarea content as raw text while typing. Filtering blank lines on every keystroke
  // made Enter impossible because React immediately removed the newline.
  const lineText = (value) => Array.isArray(value) ? value.join('\n') : (typeof value === 'string' ? value : '');
  const lineArray = (value) => (Array.isArray(value) ? value.join('\n') : String(value ?? '')).split(/\r?\n/).map(v => v.trim()).filter(Boolean);

  const canWrite = Boolean(db && isAdmin && cloudReady && connected && !cloudBusy && !syncBusy);
  const canSync = canWrite && !dirty && !plan.invalid && plan.count > 0;

  const backupHints = () => {
    const data = JSON.stringify(plan.previous, null, 2);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    link.download = 'guesswho-hint-lama-' + Date.now() + '.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  const syncHints = async () => {
    if (!canSync) return;
    const prompt = [
      `Sinkronkan hint untuk ${plan.count} entri bawaan ke Firebase?`,
      `${plan.replaced} entri memiliki hint yang akan diganti, termasuk hasil edit manual.`,
      'Foto, jawaban, dan tokoh tambahan tetap sama. Perubahan berlaku untuk semua pemain.'
    ].join('\n\n');
    if (!window.confirm(prompt)) return;
    setSyncBusy(true);
    setSavedMessage('');
    setSyncMessage('');
    try {
      // One atomic multi-path write, scoped strictly to built-in hint leaves.
      // onValue refreshes the form and the game cache, including on rollback.
      await update(ref(db, 'adminOverrides/people'), plan.changes);
      setSyncMessage(`Berhasil menyinkronkan ${plan.count} entri ke Firebase. Mulai permainan baru untuk melihat hint terbaru.`);
    } catch (error) {
      setSyncMessage(/permission.denied/i.test(error.code || error.message)
        ? 'Firebase menolak perubahan. Periksa izin akun admin untuk adminOverrides/people.'
        : `Sinkronisasi gagal. ${error.message}`);
    } finally {
      setSyncBusy(false);
    }
  };

  const save = async () => {
    if (!canWrite) return;
    // A later photo edit must not write an old copy of every hint back to Firebase.
    const changes = {};
    for (const [id, url] of Object.entries(suggestions)) changes[id + '/imageUrl'] = url;
    for (const [id, fields] of Object.entries(edits)) {
      for (const [field, value] of Object.entries(fields)) {
        changes[id + '/' + field] = field === 'imageUrl' ? (value.trim() || null) : lineArray(value);
      }
    }
    if (!Object.keys(changes).length) return setSavedMessage('Tidak ada perubahan untuk disimpan.');
    setCloudBusy(true);
    setSyncMessage('');
    try {
      await update(ref(db, 'adminOverrides/people'), changes);
      setEdits({});
      setSuggestions({});
      setSavedMessage('Perubahan tersimpan di Firebase.');
    } catch (error) { setSavedMessage(`Gagal menyimpan ke Firebase. ${error.message}`); }
    finally { setCloudBusy(false); }
  };

  const exportFiles = () => {
    const overrideMap = drafts;
    const apply = (person) => { const o = overrideMap[person.id] || {}; const editedImage = urls[person.id] ?? o.imageUrl; return { ...person, ...(editedImage ? { imageUrl: editedImage } : {}), ...(o.acceptedAnswers !== undefined ? { acceptedAnswers: lineArray(o.acceptedAnswers) } : {}), ...(o.hints !== undefined ? { hints: lineArray(o.hints) } : {}) }; };
    const newIds = new Set(newPeople.map(p => p.id));
    const basePeople = FAMOUS_PEOPLE.filter(p => !newIds.has(p.id)).map(apply);
    const updatedNewPeople = newPeople.map(apply);
    const peopleModule = `import { newPeople } from './people_new.js';\n\nexport const CATEGORIES = ${JSON.stringify(CATEGORIES, null, 2)};\n\nexport const FAMOUS_PEOPLE = ${JSON.stringify(basePeople, null, 2)}.concat(newPeople.map((person) => ({ ...person, category: person.category === 'music' ? 'singer' : person.category, imageSource: person.imageSource || 'Wikipedia / Wikimedia Commons' })));\n\nconst CATEGORY_MERGE = (category) => { if (category === 'president' || category === 'politician') return 'leader'; if (category === 'scientist' || category === 'history') return 'history'; if (category === 'music') return 'singer'; return category; };\nexport function getAllPeopleWithOverrides() { let overrides = {}; try { overrides = JSON.parse(localStorage.getItem('guesswho_people_overrides') || '{}'); } catch { overrides = {}; } let imageOverrides = {}; try { imageOverrides = JSON.parse(localStorage.getItem('guesswho_image_overrides') || '{}'); } catch {} const seen = new Set(); return FAMOUS_PEOPLE.map((p) => { const o = overrides[p.id] || {}; return { ...p, ...o, category: CATEGORY_MERGE(p.category), imageUrl: imageOverrides[p.id] ?? o.imageUrl ?? p.imageUrl, hints: Array.isArray(o.hints) ? o.hints : p.hints, acceptedAnswers: Array.isArray(o.acceptedAnswers) ? o.acceptedAnswers : p.acceptedAnswers }; }).filter((p) => { const key = String(p.name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, ''); if (!key || seen.has(key)) return false; seen.add(key); return true; }); }\nexport function getGameQuestions(categoryId = 'all', count = 5) { let pool = getAllPeopleWithOverrides(); if (categoryId && categoryId !== 'all') pool = pool.filter((p) => p.category === CATEGORY_MERGE(categoryId)); for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; } return pool.slice(0, Math.min(count, pool.length)); }`;
    const download = (name, content) => { const blob = new Blob([content], { type: 'text/javascript;charset=utf-8' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
    download('people.js', peopleModule);
    download('people_new.js', `export const newPeople = ${JSON.stringify(updatedNewPeople, null, 2)};\n`);
    setSavedMessage('File people.js dan people_new.js sedang diunduh. Ganti file di src/data/ setelah dicadangkan.');
  };
  const shown = people.filter(p => {
    const q = query.trim().toLowerCase();
    const matches = !q || `${p.name} ${p.category} ${p.nationality}`.toLowerCase().includes(q);
    const status = filter === 'all' || (filter === 'failed' && (failed[p.id] || (!p.imageUrl && !urls[p.id]))) || (filter === 'loaded' && loaded[p.id]);
    return matches && status;
  });
  const reset = (id) => {
    setSuggestions(prev => { const copy = { ...prev }; delete copy[id]; return copy; });
    updateDraft(id, 'imageUrl', '');
  };
  if (!authReady) return <div className="admin-auth-wrap"><div className="glass-panel admin-auth-card">Memeriksa akses admin...</div></div>;

  if (!isAdmin) return <div className="admin-auth-wrap"><form className="glass-panel admin-auth-card" onSubmit={handleLogin}>
    <div className="admin-auth-icon"><ShieldCheck size={28}/></div><h1>Login Admin</h1><p className="admin-muted">Halaman ini khusus admin GuessWho.</p>
    <label htmlFor="admin-email">Email admin</label><input id="admin-email" type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="admin@email.com" />
    <label htmlFor="admin-password">Password</label><input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Password Firebase Auth" />
    {authError && <p className="admin-auth-error">{authError}</p>}
    {!auth && <p className="admin-auth-error">Firebase belum terkonfigurasi. Periksa file .env.local.</p>}
    {!adminEmails.length && <p className="admin-auth-error">Tambahkan VITE_ADMIN_EMAILS di .env.local terlebih dahulu.</p>}
    <button className="btn btn-primary admin-full" type="submit" disabled={authBusy || !auth || !adminEmails.length}><LogIn size={16}/>{authBusy ? 'Memproses...' : 'Masuk sebagai Admin'}</button>
    <button className="btn btn-secondary admin-full" type="button" onClick={()=>onNavigate('home')}><ArrowLeft size={16}/> Kembali</button>
  </form></div>;

  return <div className="container admin-images-page">
    <div className="admin-top-actions"><button className="btn btn-secondary" onClick={()=>onNavigate('home')}><ArrowLeft size={16}/> Kembali</button><button className="btn btn-secondary" onClick={async()=>{await signOut(auth); onNavigate('home');}}><LogOut size={16}/> Keluar Admin</button></div>
    <h1>Admin Debug Foto</h1>
    <p style={{color:'var(--text-secondary)'}}>Edit foto, accepted answers, dan hints. Perubahan disimpan ke Firebase agar dipakai semua perangkat. {cloudReady && connected ? 'Sinkronisasi aktif.' : 'Menghubungkan ke Firebase...'}</p>
    <div className="admin-toolbar">
      <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari nama atau kategori" className="admin-search" />
      <select value={filter} onChange={e=>setFilter(e.target.value)} className="admin-filter"><option value="all">Semua foto</option><option value="failed">Gagal / URL kosong</option><option value="loaded">Berhasil dimuat</option></select>
      <button className="btn btn-primary" onClick={save} disabled={!canWrite}><Save size={16}/>{cloudBusy ? 'Menyimpan...' : 'Simpan semua'}</button><button className="btn btn-secondary" onClick={exportFiles}><Download size={16}/> Export people.js + people_new.js</button>
    </div>
    <section className="glass-panel" aria-labelledby="hint-sync-title"
      style={{padding:'1.1rem 1.25rem', display:'flex', flexWrap:'wrap', alignItems:'center', gap:'1rem', borderRadius:'14px'}}>
      <div style={{flex:'1 1 320px', minWidth:0}}>
        <h2 id="hint-sync-title" style={{fontSize:'1.1rem', marginBottom:4}}>Hint dari file game</h2>
        <p style={{fontSize:'.9rem',color:'var(--text-secondary)'}} aria-live="polite">
          {syncBusy ? 'Menunggu konfirmasi penyimpanan dari Firebase…'
            : !cloudReady || !connected ? 'Menunggu koneksi Firebase…'
            : plan.invalid ? `Sinkronisasi dihentikan. Periksa ID dan tiga hint pada ${plan.invalid} entri.`
            : plan.count ? `${plan.count} dari ${FAMOUS_PEOPLE.length} entri perlu disinkronkan. Hint lama pada ${plan.replaced} entri akan diganti.`
            : `Semua hint untuk ${FAMOUS_PEOPLE.length} entri sudah sesuai dengan file game.`}
        </p>
        <small style={{color:'var(--text-secondary)'}}>Berlaku untuk semua kategori. Foto, jawaban, dan tokoh tambahan tetap sama.</small>
        {dirty && <p style={{color:'#facc15',fontSize:'.85rem'}}>Simpan dulu perubahan di kartu tokoh sebelum menyinkronkan hint.</p>}
      </div>
      <div className="admin-toolbar" style={{margin:0}}>
        {cloudReady && plan.replaced > 0 && <button type="button" className="btn btn-secondary" onClick={backupHints} disabled={!canWrite}>
          <Download size={16}/> Unduh hint lama
        </button>}
        <button type="button" className="btn btn-primary" onClick={syncHints} disabled={!canSync}
          style={{opacity:canSync ? 1 : .6, cursor:canSync ? 'pointer' : 'not-allowed'}}>
          <RefreshCw size={16}/> {syncBusy ? 'Menyinkronkan…' : 'Sinkronkan Semua Hint'}
        </button>
      </div>
      {syncMessage && <p role="status" style={{flexBasis:'100%',fontSize:'.9rem'}}>{syncMessage}</p>}
    </section>
    {savedMessage && <p role="status">{savedMessage}</p>}
    <form className="admin-add-form glass-panel" onSubmit={addPerson}>
      <div className="admin-add-heading"><h2>Tambah Tokoh</h2><p>Data baru langsung disimpan ke Firebase dan tersedia di Solo maupun Multiplayer.</p></div>
      <div className="admin-add-grid">
        <label>Nama tokoh<input value={newPerson.name} onChange={e=>setNewPerson(v=>({...v,name:e.target.value}))} placeholder="Contoh: Taylor Swift" required /></label>
        <label>Kategori<select value={newPerson.category} onChange={e=>setNewPerson(v=>({...v,category:e.target.value}))}><option value="leader">Presiden, Politikus & Pemimpin Negara</option><option value="singer">Penyanyi & Musisi</option><option value="actor">Aktor & Aktris</option><option value="athlete">Atlet & Olahragawan</option><option value="creator">Content Creator & Influencer</option><option value="history">Tokoh Sejarah, Ilmuwan & Penemu</option><option value="other">Tokoh Terkenal Lainnya</option></select></label>
        <label>Negara<input value={newPerson.nationality} onChange={e=>setNewPerson(v=>({...v,nationality:e.target.value}))} placeholder="Negara" /></label>
        <label>Profesi / dikenal sebagai<input value={newPerson.profession} onChange={e=>setNewPerson(v=>({...v,profession:e.target.value}))} placeholder="Penyanyi, aktor, atlet..." /></label>
        <label className="admin-add-wide">URL foto langsung<input type="url" value={newPerson.imageUrl} onChange={e=>setNewPerson(v=>({...v,imageUrl:e.target.value}))} placeholder="https://..." /></label>
        <label>3 petunjuk (satu per baris)<textarea rows="4" value={newPerson.hints} onChange={e=>setNewPerson(v=>({...v,hints:e.target.value}))} placeholder="Petunjuk sulit\nPetunjuk sedang\nPetunjuk mudah" required /></label>
        <label>Jawaban alternatif (satu per baris)<textarea rows="4" value={newPerson.acceptedAnswers} onChange={e=>setNewPerson(v=>({...v,acceptedAnswers:e.target.value}))} placeholder="Nama panggilan\nNama lain" /></label>
      </div>
      <button className="btn btn-primary admin-add-submit" type="submit" disabled={addBusy || !cloudReady}><Save size={16}/>{addBusy ? 'Menyimpan...' : 'Tambahkan ke Firebase'}</button>
    </form>
    <div className="admin-image-grid">
      {shown.map(p => { const url = urls[p.id] ?? p.imageUrl ?? ''; const handleAdminImageError = async () => {
        setLoaded(s=>({...s,[p.id]:false}));
        if (fallbackTried[p.id]) { setFailed(s=>({...s,[p.id]:true})); return; }
        setFallbackTried(s=>({...s,[p.id]:true}));
        const title = String(p.name || '').replace(/^(Ir\.?|Dr\.?|Prof\.?)\s*/i, '').trim();
        try {
          const endpoint = `https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&prop=pageimages&piprop=thumbnail&pithumbsize=600&redirects=1&titles=${encodeURIComponent(title.replace(/ /g, '_'))}&origin=*`;
          const response = await fetch(endpoint, { headers: { Accept: 'application/json' } });
          const data = response.ok ? await response.json() : null;
          let fallbackUrl = data?.query?.pages?.[0]?.thumbnail?.source;
          if (!fallbackUrl) {
            const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(title)}&gsrnamespace=0&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=600&format=json&origin=*`;
            const searchResponse = await fetch(searchUrl, { headers: { Accept: 'application/json' } });
            const searchData = searchResponse.ok ? await searchResponse.json() : null;
            fallbackUrl = Object.values(searchData?.query?.pages || {})[0]?.thumbnail?.source;
          }
          if (fallbackUrl && fallbackUrl !== url) {
            // Set the discovered URL into the editable field so admin can save it to Firebase.
            setSuggestions(current => ({ ...current, [p.id]: fallbackUrl }));
            setFailed(current => ({ ...current, [p.id]: false }));
            setLoaded(current => ({ ...current, [p.id]: false }));
            return;
          }
        } catch (error) {
          console.warn(`[GuessWho Admin] Gagal mencari foto pengganti untuk ${p.name}:`, error);
        }
        setFailed(s=>({...s,[p.id]:true}));
      }; return <div key={p.id} className="glass-panel admin-image-card">
        <div style={{height:'180px', background:'#0f172a', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden'}}>
          {url ? <img src={url} alt={p.name} onLoad={()=>{setLoaded(s=>({...s,[p.id]:true}));setFailed(s=>({...s,[p.id]:false}));}} onError={handleAdminImageError} style={{width:'100%',height:'100%',objectFit:'contain'}} /> : <span>URL foto kosong</span>}
        </div>
        <strong>{p.name}</strong><small>{p.category} · {p.nationality || 'Negara tidak tersedia'}</small>
        <small style={{color:failed[p.id] || !url ? '#fb7185' : loaded[p.id] ? '#34d399' : 'var(--text-secondary)'}}>{!url ? 'URL kosong' : failed[p.id] ? 'Gagal dimuat' : loaded[p.id] ? 'Berhasil dimuat' : 'Memeriksa gambar...'}</small>
        <input value={url} disabled={cloudBusy || syncBusy} onChange={e=>updateDraft(p.id, 'imageUrl', e.target.value)} placeholder="Tempel URL foto langsung" className="admin-url-input" />
        <label className="admin-field-label">Accepted answers (satu jawaban per baris)</label>
        <textarea disabled={cloudBusy || syncBusy} className="admin-edit-textarea" value={lineText(drafts[p.id]?.acceptedAnswers ?? p.acceptedAnswers ?? p.aliases ?? [])} onChange={e=>updateDraft(p.id, 'acceptedAnswers', e.target.value)} rows={3} />
        <label className="admin-field-label">Hints (satu petunjuk per baris)</label>
        <textarea disabled={cloudBusy || syncBusy} className="admin-edit-textarea" value={lineText(drafts[p.id]?.hints ?? p.hints ?? [])} onChange={e=>updateDraft(p.id, 'hints', e.target.value)} rows={3} />
        <div className="admin-card-actions"><button className="btn btn-primary" onClick={save} disabled={!canWrite}><Save size={14}/> Simpan</button><button className="btn btn-secondary" disabled={cloudBusy || syncBusy} onClick={()=>reset(p.id)}><RotateCcw size={14}/> Reset</button>{url && <a className="btn btn-secondary" href={url} target="_blank" rel="noreferrer" title="Buka foto"><ExternalLink size={14}/></a>}</div>
      </div>})}
    </div>
    <small>Ditampilkan {shown.length} dari {people.length} tokoh. Deteksi berhasil dimuat tidak menjamin foto menggambarkan orang yang benar, jadi cek visualnya juga.</small>
  </div>;
}
