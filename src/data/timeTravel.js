import { getStoryPeopleByYear, getAllStoryPeople } from './people_story.js';

export const TIME_TRAVEL_STEPS = [
  {
    id: 'tt-1950',
    year: 1950,
    label: 'Tahun 1950',
    category: 'leader',
    dialogue: [
      'Waduh! Mesin waktunya rusak dan melempar kita ke tahun 1950!',
      'Untuk mengisi daya mesin waktu agar bisa maju ke era berikutnya, tebak tokoh dari masa ini dulu!'
    ]
  },
  {
    id: 'tt-1970',
    year: 1970,
    label: 'Tahun 1970',
    category: 'singer',
    dialogue: [
      'Berhasil! Daya mesin waktu naik dan kita melesat maju ke tahun 1970!',
      'Tebak tokoh terkenal dari era ini supaya kita bisa terus maju mendekati masa depan!'
    ]
  },
  {
    id: 'tt-1990',
    year: 1990,
    label: 'Tahun 1990',
    category: 'athlete',
    dialogue: [
      'Mantap! Kita sudah sampai di tahun 1990!',
      'Sedikit lagi menuju abad ke-21. Ayo tebak tokoh legendaris era ini!'
    ]
  },
  {
    id: 'tt-2010',
    year: 2010,
    label: 'Tahun 2010',
    category: 'actor',
    dialogue: [
      'Kita mendarat di tahun 2010! Portal menuju 2026 sudah mulai terlihat.',
      'Selesaikan tebakan di era ini untuk membuka portal pulang!'
    ]
  },
  {
    id: 'tt-2026',
    year: 2026,
    label: 'Portal 2026',
    category: 'creator',
    dialogue: [
      'Portal waktu ke tahun 2026 sudah terbuka lebar!',
      'Tebak satu tokoh modern terakhir ini untuk mengunci koordinat dan pulang ke 2026!'
    ]
  }
];

function formatStoryPerson(person, targetYear) {
  if (!person) return null;

  const cleanHints = Array.isArray(person.hints)
    ? person.hints.filter((h) => typeof h === 'string' && h.trim().length > 0)
    : [];

  return {
    ...person,
    year: person.year ?? targetYear,
    hints:
      cleanHints.length > 0
        ? cleanHints
        : [
            `Profesi: ${person.profession || 'Tokoh terkenal'}.`,
            `Asal: ${person.nationality || 'Tidak diketahui'}.`,
          ],
  };
}

/**
 * Mengambil seluruh (maksimal 5) tokoh pada tahun langkah Time Travel tertentu.
 */
export function getQuestionsForYear(step, limit = 5) {
  const targetYear = Number(step?.year || 1950);
  const yearPeople = getStoryPeopleByYear(targetYear, limit);

  return yearPeople.map((person) => formatStoryPerson(person, targetYear));
}

/**
 * Mengambil 1 tokoh acak dari tahun pada step Time Travel (menghindari ID yang sudah dipakai).
 */
export function getQuestionForYear(step, usedIds = []) {
  const targetYear = Number(step?.year || 1950);
  let pool = getStoryPeopleByYear(targetYear, 5);

  if (!Array.isArray(pool) || pool.length === 0) {
    pool = getAllStoryPeople(5);
  }

  if (!Array.isArray(pool) || pool.length === 0) {
    return null;
  }

  const unused = pool.filter((person) => !usedIds.includes(person.id));
  const candidates = unused.length > 0 ? unused : pool;
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];

  return formatStoryPerson(chosen, targetYear);
}