import { newPeople } from './people_new.js';

export const CATEGORIES = [
  {
    "id": "all",
    "name": "Semua Kategori (Acak)",
    "icon": "Sparkles",
    "desc": "Tebak tokoh dari semua kategori secara acak"
  },
  {
    "id": "leader",
    "name": "Presiden, Politikus & Pemimpin Negara",
    "icon": "Landmark",
    "desc": "Presiden, pejabat, dan pemimpin negara"
  },
  {
    "id": "singer",
    "name": "Penyanyi & Musisi",
    "icon": "Music",
    "desc": "Musisi Indonesia dan internasional"
  },
  {
    "id": "actor",
    "name": "Aktor & Aktris",
    "icon": "Film",
    "desc": "Bintang film dan perfilman"
  },
  {
    "id": "athlete",
    "name": "Atlet & Olahragawan",
    "icon": "Trophy",
    "desc": "Atlet dari berbagai cabang olahraga"
  },
  {
    "id": "creator",
    "name": "Content Creator & Influencer",
    "icon": "Video",
    "desc": "YouTuber, streamer, dan kreator digital"
  },
  {
    "id": "history",
    "name": "Tokoh Sejarah, Ilmuwan & Penemu",
    "icon": "BookOpen",
    "desc": "Tokoh sejarah, ilmuwan, dan penemu"
  },
  {
    "id": "other",
    "name": "Tokoh Terkenal Lainnya",
    "icon": "Briefcase",
    "desc": "Pebisnis dan figur publik lainnya"
  }
];

export const FAMOUS_PEOPLE = [
  {
    "id": "person_001",
    "name": "Ir. Soekarno",
    "aliases": [
      "Soekarno",
      "Sukarno",
      "Bung Karno"
    ],
    "category": "president",
    "nationality": "Indonesia",
    "profession": "Proklamator & Presiden RI ke-1",
    "hints": [
      "Ia belajar teknik sipil di Bandung pada masa kolonial.",
      "Pidatonya pada 1 Juni 1945 memperkenalkan istilah Pancasila.",
      "Presiden pertama RI ini membacakan teks Proklamasi bersama Hatta."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Presiden_Sukarno.jpg/960px-Presiden_Sukarno.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons (Public Domain)",
    "acceptedAnswers": [
      "Soekarno",
      "Sukarno",
      "Ir Soekarno",
      "Ir. Soekarno",
      "Bung Karno"
    ]
  },
  {
    "id": "person_002",
    "name": "Joko Widodo",
    "aliases": [
      "Jokowi",
      "Joko Widodo"
    ],
    "category": "president",
    "nationality": "Indonesia",
    "profession": "Presiden RI ke-7",
    "hints": [
      "Ia pernah mengekspor mebel dari Jawa Tengah.",
      "Dari kursi Wali Kota Solo, ia beralih memimpin Jakarta.",
      "Presiden ketujuh RI ini sering blusukan dengan kemeja putih."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Joko_Widodo_2019_official_portrait.jpg/960px-Joko_Widodo_2019_official_portrait.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons (Official Presidential Portrait)",
    "acceptedAnswers": [
      "Jokowi",
      "Joko Widodo",
      "Presiden Jokowi"
    ]
  },
  {
    "id": "person_003",
    "name": "B.J. Habibie",
    "aliases": [
      "Habibie",
      "Bacharuddin Jusuf Habibie",
      "BJ Habibie"
    ],
    "category": "president",
    "nationality": "Indonesia",
    "profession": "Insinyur Dirgantara & Presiden RI ke-3",
    "hints": [
      "Ia pernah merancang pesawat terbang di Jerman.",
      "Ia memimpin pengembangan pesawat N-250 Gatotkaca di Bandung.",
      "Kisah cinta presiden ketiga RI ini dengan Ainun diangkat ke layar lebar."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/B._J._Habibie%2C_President_of_Indonesia_portrait.jpg/960px-B._J._Habibie%2C_President_of_Indonesia_portrait.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Habibie",
      "BJ Habibie",
      "B.J. Habibie",
      "Bacharuddin Jusuf Habibie"
    ]
  },
  {
    "id": "person_004",
    "name": "Barack Obama",
    "aliases": [
      "Obama",
      "Barack Hussein Obama"
    ],
    "category": "president",
    "nationality": "Amerika Serikat",
    "profession": "Presiden AS ke-44",
    "hints": [
      "Ia pernah tinggal di Menteng saat masih SD.",
      "Senator asal Illinois ini berkampanye dengan slogan “Yes We Can”.",
      "Ia menjadi presiden kulit hitam pertama Amerika Serikat."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/President_Barack_Obama.jpg/960px-President_Barack_Obama.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons (White House Official)",
    "acceptedAnswers": [
      "Barack Obama",
      "Obama",
      "Barack Hussein Obama"
    ]
  },
  {
    "id": "person_005",
    "name": "Abraham Lincoln",
    "aliases": [
      "Lincoln",
      "Abe Lincoln"
    ],
    "category": "president",
    "nationality": "Amerika Serikat",
    "profession": "Presiden AS ke-16",
    "hints": [
      "Ia pernah bekerja sebagai pengacara di Illinois.",
      "Ia menyampaikan pidato singkat di Gettysburg saat Perang Saudara.",
      "Presiden AS yang mengeluarkan Proklamasi Emansipasi ini tampil di uang lima dolar."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Abraham_Lincoln_O-77_matte_collodion_print.jpg/960px-Abraham_Lincoln_O-77_matte_collodion_print.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons (Library of Congress)",
    "acceptedAnswers": [
      "Abraham Lincoln",
      "Lincoln",
      "Abe Lincoln"
    ]
  },
  {
    "id": "person_006",
    "name": "Nelson Mandela",
    "aliases": [
      "Mandela",
      "Madiba"
    ],
    "category": "president",
    "nationality": "Afrika Selatan",
    "profession": "Pejuang Anti-Apartheid & Presiden Afrika Selatan",
    "hints": [
      "Ia membuka kantor hukum bersama Oliver Tambo di Johannesburg.",
      "Ia menjalani sebagian dari 27 tahun masa tahanannya di Pulau Robben.",
      "Pejuang antiapartheid ini menjadi presiden kulit hitam pertama Afrika Selatan."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Nelson_Mandela_1994.jpg/960px-Nelson_Mandela_1994.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Nelson Mandela",
      "Mandela",
      "Madiba"
    ]
  },
  {
    "id": "person_007",
    "name": "Sri Mulyani Indrawati",
    "aliases": [
      "Sri Mulyani",
      "SMI"
    ],
    "category": "politician",
    "nationality": "Indonesia",
    "profession": "Ekonom & Menteri Keuangan RI",
    "hints": [
      "Ekonom kelahiran Bandar Lampung ini meraih gelar doktor di Illinois.",
      "Ia pernah menjabat direktur pelaksana Bank Dunia.",
      "Ia mengelola APBN sebagai menteri keuangan di era SBY dan Jokowi."
    ],
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Sri_Mulyani%2C_Menteri_Keuangan_%282021%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageSource": "Wikimedia Commons (Kemenkeu RI)",
    "acceptedAnswers": [
      "Sri Mulyani",
      "Sri Mulyani Indrawati",
      "Ibu Sri Mulyani"
    ]
  },
  {
    "id": "person_008",
    "name": "Winston Churchill",
    "aliases": [
      "Churchill",
      "Sir Winston Churchill"
    ],
    "category": "politician",
    "nationality": "Inggris (Britania Raya)",
    "profession": "Perdana Menteri Britania Raya",
    "hints": [
      "Buku dan pidatonya mengantarkannya meraih Nobel Sastra 1953.",
      "Ia sering difoto dengan cerutu dan dua jari membentuk huruf V.",
      "Perdana Menteri Inggris ini memimpin negaranya melawan Hitler pada Perang Dunia II."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Sir_Winston_Churchill_-_19086236948_%28restored%29.jpg/960px-Sir_Winston_Churchill_-_19086236948_%28restored%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons (Library and Archives Canada)",
    "acceptedAnswers": [
      "Winston Churchill",
      "Churchill",
      "Sir Winston Churchill"
    ]
  },
  {
    "id": "person_009",
    "name": "Angela Merkel",
    "aliases": [
      "Merkel"
    ],
    "category": "politician",
    "nationality": "Jerman",
    "profession": "Kanselir Jerman (2005-2021)",
    "hints": [
      "Ia meneliti kimia kuantum sebelum terjun ke politik.",
      "Kedua tangannya kerap membentuk belah ketupat saat berfoto.",
      "Kanselir perempuan pertama Jerman ini menjabat selama 16 tahun."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Angela_Merkel_2019_cropped.jpg/960px-Angela_Merkel_2019_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Angela Merkel",
      "Merkel"
    ]
  },
  {
    "id": "person_010",
    "name": "Iwan Fals",
    "aliases": [
      "Virgiawan Listanto",
      "Bang Iwan"
    ],
    "category": "singer",
    "nationality": "Indonesia",
    "profession": "Musisi & Penyanyi Balada Legendaris",
    "hints": [
      "Ia pernah mengamen dan tampil di acara hajatan.",
      "Para penggemarnya membentuk organisasi bernama Orang Indonesia atau Oi.",
      "Penyanyi bersuara berat ini membawakan “Bento” dan “Bongkar” bersama Swami."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Iwan_Fals%2C_2015_%28cropped%29.jpg/960px-Iwan_Fals%2C_2015_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Iwan Fals",
      "Virgiawan Listanto",
      "Bang Iwan"
    ]
  },
  {
    "id": "person_011",
    "name": "Freddie Mercury",
    "aliases": [
      "Farrokh Bulsara"
    ],
    "category": "singer",
    "nationality": "Inggris (Britania Raya)",
    "profession": "Vokalis Band Legendaris Queen",
    "hints": [
      "Ia lahir di Zanzibar dan pernah bersekolah di India.",
      "Di Live Aid 1985, ia mengajak penonton Wembley berbalas vokal.",
      "Vokalis Queen ini menulis dan menyanyikan “Bohemian Rhapsody”."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Freddie_Mercury_performing_in_New_Haven%2C_CT%2C_November_1977.jpg/960px-Freddie_Mercury_performing_in_New_Haven%2C_CT%2C_November_1977.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Freddie Mercury",
      "Farrokh Bulsara",
      "Mercury"
    ]
  },
  {
    "id": "person_012",
    "name": "Michael Jackson",
    "aliases": [
      "MJ",
      "King of Pop"
    ],
    "category": "singer",
    "nationality": "Amerika Serikat",
    "profession": "Penyanyi, Penari & \"King of Pop\"",
    "hints": [
      "Ia memulai karier di panggung bersama empat kakaknya.",
      "Video musik “Thriller” menampilkan koreografi bersama sekelompok zombi.",
      "Pelantun “Billie Jean” ini identik dengan moonwalk dan satu sarung tangan putih."
    ],
    "imageUrl": "https://media.newyorker.com/photos/5b86ded37b50300447d167eb/master/pass/StFelix-Michael-Jackson.jpg",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Michael Jackson",
      "MJ",
      "King of Pop"
    ]
  },
  {
    "id": "person_013",
    "name": "Taylor Swift",
    "aliases": [
      "Swift"
    ],
    "category": "singer",
    "nationality": "Amerika Serikat",
    "profession": "Penyanyi & Pencipta Lagu Papan Atas",
    "hints": [
      "Saat remaja, ia pindah ke Tennessee untuk mengejar karier musik country.",
      "Ia memberi judul salah satu albumnya sesuai tahun kelahirannya, 1989.",
      "Pelantun “Love Story” dan “Blank Space” ini menggelar The Eras Tour."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Taylor_Swift_at_the_2023_MTV_Video_Music_Awards_%283%29.png/960px-Taylor_Swift_at_the_2023_MTV_Video_Music_Awards_%283%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Taylor Swift",
      "Swift"
    ]
  },
  {
    "id": "person_014",
    "name": "Raisa Andriana",
    "aliases": [
      "Raisa"
    ],
    "category": "singer",
    "nationality": "Indonesia",
    "profession": "Penyanyi Pop R&B Indonesia",
    "hints": [
      "Ia pernah menjadi vokalis band yang kemudian dikenal sebagai Vierratale.",
      "Ia berduet dengan Isyana Sarasvati dalam “Anganku Anganmu”.",
      "Pelantun “Serba Salah” dan “Kali Kedua” ini menggelar konser tunggal di GBK."
    ],
    "imageUrl": "https://cdn.tatlerasia.com/tatlerasia/i/2026/07/09005802-raissa_cover_1280x1600.jpg",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Raisa",
      "Raisa Andriana"
    ]
  },
  {
    "id": "person_015",
    "name": "Reza Rahadian",
    "aliases": [
      "Reza Rahadian Matulessy"
    ],
    "category": "actor",
    "nationality": "Indonesia",
    "profession": "Aktor Film & Teater",
    "hints": [
      "Ia memerankan seniman Betawi dalam film Benyamin Biang Kerok.",
      "Karakter bos bernama Bossman ia mainkan dalam My Stupid Boss.",
      "Di film Habibie & Ainun, ia memerankan presiden ketiga RI bersama Bunga Citra Lestari."
    ],
    "imageUrl": "https://assets.promediateknologi.id/crop/0x0:0x0/1200x0/webp/photo/2022/06/29/1911985857.jpeg",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Reza Rahadian",
      "Reza Rahadian Matulessy"
    ]
  },
  {
    "id": "person_016",
    "name": "Leonardo DiCaprio",
    "aliases": [
      "DiCaprio",
      "Leo DiCaprio"
    ],
    "category": "actor",
    "nationality": "Amerika Serikat",
    "profession": "Aktor Film Hollywood",
    "hints": [
      "Ia pernah memerankan penipu muda dalam Catch Me If You Can.",
      "Perannya sebagai penyintas serangan beruang di The Revenant membuahkan Oscar.",
      "Ia memerankan Jack, penumpang kapal yang jatuh cinta pada Rose di Titanic."
    ],
    "imageUrl": "https://cdn.britannica.com/65/227665-050-D74A477E/American-actor-Leonardo-DiCaprio-2016.jpg",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Leonardo DiCaprio",
      "Leonardo Di Caprio",
      "DiCaprio",
      "Leo DiCaprio"
    ]
  },
  {
    "id": "person_017",
    "name": "Keanu Reeves",
    "aliases": [
      "Keanu"
    ],
    "category": "actor",
    "nationality": "Kanada",
    "profession": "Aktor Film Aksi",
    "hints": [
      "Aktor kelahiran Beirut ini juga bermain bas di band Dogstar.",
      "Sebagai Neo, ia harus memilih pil merah atau biru.",
      "Ia memerankan pembunuh bayaran pencinta anjing dalam seri John Wick."
    ],
    "imageUrl": "https://i.guim.co.uk/img/media/d080da48fee755dd1d201685c07694e8b3cd189c/0_268_2800_3395/master/2800.jpg?width=700&quality=85&auto=format&fit=max&s=b0f79b69fc1e04b81278fa4ccb7f11be",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Keanu Reeves",
      "Keanu"
    ]
  },
  {
    "id": "person_018",
    "name": "Tom Cruise",
    "aliases": [
      "Thomas Cruise Mapother IV"
    ],
    "category": "actor",
    "nationality": "Amerika Serikat",
    "profession": "Aktor & Produser Film Laga",
    "hints": [
      "Ia pernah berperan sebagai agen olahraga dalam Jerry Maguire.",
      "Ia menerbangkan jet tempur di layar sebagai Maverick dalam Top Gun.",
      "Sebagai Ethan Hunt di Mission: Impossible, ia kerap melakukan sendiri adegan berbahaya."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Tom_Cruise_at_53rd_Saturn_Awards_2026-01.jpg/960px-Tom_Cruise_at_53rd_Saturn_Awards_2026-01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Tom Cruise",
      "Thomas Cruise"
    ]
  },
  {
    "id": "person_019",
    "name": "Cristiano Ronaldo",
    "aliases": [
      "Ronaldo",
      "CR7",
      "Cristiano Ronaldo dos Santos Aveiro"
    ],
    "category": "athlete",
    "nationality": "Portugal",
    "profession": "Pesepakbola Profesional",
    "hints": [
      "Ia mengawali karier profesional bersama Sporting CP di Portugal.",
      "Ia meraih Ballon d’Or bersama Manchester United dan Real Madrid.",
      "Kapten Portugal bernomor tujuh ini merayakan gol dengan teriakan “Siuuu!”."
    ],
    "imageUrl": "https://i.pinimg.com/1200x/3b/af/79/3baf7973f227e007e6b3d18c7aec6e22.jpg",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Cristiano Ronaldo",
      "Ronaldo",
      "CR7",
      "Cristiano Ronaldo dos Santos Aveiro"
    ]
  },
  {
    "id": "person_020",
    "name": "Lionel Messi",
    "aliases": [
      "Messi",
      "La Pulga",
      "Lionel Andres Messi"
    ],
    "category": "athlete",
    "nationality": "Argentina",
    "profession": "Pesepakbola Profesional",
    "hints": [
      "Ia lahir di Rosario dan bermain untuk tim junior Newell’s Old Boys.",
      "Di Barcelona, ia membentuk trio penyerang bersama Suárez dan Neymar.",
      "Kapten Argentina bernomor sepuluh ini mengangkat trofi Piala Dunia 2022."
    ],
    "imageUrl": "https://i.pinimg.com/736x/c7/b2/4e/c7b24efe2effb692793ff42466e0273d.jpg",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Lionel Messi",
      "Messi",
      "Leo Messi",
      "Lionel Andres Messi"
    ]
  },
  {
    "id": "person_021",
    "name": "Taufik Hidayat",
    "aliases": [
      "Taufik"
    ],
    "category": "athlete",
    "nationality": "Indonesia",
    "profession": "Pemain Bulu Tangkis (Tunggal Putra)",
    "hints": [
      "Ia menaklukkan Lin Dan di final Kejuaraan Dunia 2005.",
      "Pemain tunggal putra ini terkenal dengan pukulan smes backhand.",
      "Ia membawa pulang emas bulu tangkis Indonesia dari Olimpiade Athena 2004."
    ],
    "imageUrl": "https://i.pinimg.com/736x/b3/14/8e/b3148efc0117fb39493a1807d9d00b9b.jpg",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Taufik Hidayat",
      "Taufik"
    ]
  },
  {
    "id": "person_022",
    "name": "Usain Bolt",
    "aliases": [
      "Bolt",
      "Lightning Bolt"
    ],
    "category": "athlete",
    "nationality": "Jamaika",
    "profession": "Pelari Cepat (Sprinter)",
    "hints": [
      "Saat kecil di Jamaika, ia gemar bermain kriket.",
      "Di Berlin, ia menuntaskan lari 100 meter dalam 9,58 detik.",
      "Sprinter Jamaika ini berpose seperti pemanah usai melewati garis finis."
    ],
    "imageUrl": "https://i.pinimg.com/1200x/45/b5/d1/45b5d16bf2a2d67cf519ca206fc8d28d.jpg",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Usain Bolt",
      "Bolt"
    ]
  },
  {
    "id": "person_023",
    "name": "Michael Jordan",
    "aliases": [
      "Jordan",
      "MJ",
      "Air Jordan"
    ],
    "category": "athlete",
    "nationality": "Amerika Serikat",
    "profession": "Pemain Bola Basket Legendaris",
    "hints": [
      "Ia membawa tim kampus North Carolina menjuarai NCAA pada 1982.",
      "Ia sempat meninggalkan NBA untuk bermain bisbol profesional.",
      "Bintang Chicago Bulls bernomor 23 ini meraih enam cincin juara NBA."
    ],
    "imageUrl": "https://i.pinimg.com/736x/e4/84/61/e48461d17f807a374d35c9150ceee099.jpg",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Michael Jordan",
      "Jordan",
      "Air Jordan"
    ]
  },
  {
    "id": "person_024",
    "name": "Deddy Corbuzier",
    "aliases": [
      "Deddy",
      "Master Corbuzier",
      "Deodatus Andreas Deddy Cahyadi Sunjoyo"
    ],
    "category": "creator",
    "nationality": "Indonesia",
    "profession": "Podcaster, Presenter & Mantan Mentalis",
    "hints": [
      "Ia pernah memperkenalkan metode diet yang disingkat OCD.",
      "Sebelum fokus di YouTube, mentalis ini memandu acara Hitam Putih.",
      "Podcaster berkepala plontos ini membuka obrolan dengan “Close the Door”."
    ],
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Deddy_Corbuzier%2C_Netmediatama%2C_03.38.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Deddy Corbuzier",
      "Deddy",
      "Master Corbuzier"
    ]
  },
  {
    "id": "person_025",
    "name": "MrBeast",
    "aliases": [
      "Jimmy Donaldson",
      "Mr Beast"
    ],
    "category": "creator",
    "nationality": "Amerika Serikat",
    "profession": "YouTuber & Filantropis",
    "hints": [
      "Salah satu video awalnya memperlihatkan ia menghitung sampai 100.000.",
      "Ia menggagas Team Trees dan Team Seas bersama Mark Rober.",
      "YouTuber ini membuat ulang Squid Game dengan hadiah 456.000 dolar."
    ],
    "imageUrl": "https://i.pinimg.com/736x/3d/e0/0f/3de00f29fded86644361fad7e78e0162.jpg",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "MrBeast",
      "Mr Beast",
      "Jimmy Donaldson"
    ]
  },
  {
    "id": "person_026",
    "name": "Raditya Dika",
    "aliases": [
      "Radit",
      "Raditya Dika Anggara"
    ],
    "category": "creator",
    "nationality": "Indonesia",
    "profession": "Penulis, Komika & Konten Kreator",
    "hints": [
      "Cerita di blog pribadinya terbit menjadi buku Kambing Jantan.",
      "Komika ini menulis dan memerankan tokoh utama Malam Minggu Miko.",
      "Penulis Cinta Brontosaurus ini menyutradarai sekaligus membintangi film Single."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Raditya_Dika_on_Interview_GoGirl_TV.jpg/960px-Raditya_Dika_on_Interview_GoGirl_TV.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Raditya Dika",
      "Radit",
      "Raditya"
    ]
  },
  {
    "id": "person_027",
    "name": "Windah Basudara",
    "aliases": [
      "Brando Franco Windah",
      "Brando",
      "Bang Brando"
    ],
    "category": "creator",
    "nationality": "Indonesia",
    "profession": "Gaming Streamer & Content Creator",
    "hints": [
      "Ia pernah bekerja di hotel sebelum rutin melakukan siaran langsung.",
      "Ia sering menyiapkan kostum dan adegan drama untuk menutup sesi bermain gim.",
      "Streamer Indonesia ini menyapa para penontonnya dengan sebutan “bocil kematian”."
    ],
    "imageUrl": "https://i.pinimg.com/736x/c5/fa/25/c5fa25a74ace1a1b5e351626a4bf6936.jpg",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Windah Basudara",
      "Windah",
      "Brando",
      "Brando Franco Windah"
    ]
  },
  {
    "id": "person_028",
    "name": "R.A. Kartini",
    "aliases": [
      "Kartini",
      "Raden Ajeng Kartini",
      "Raden Ayu Kartini"
    ],
    "category": "history",
    "nationality": "Indonesia",
    "profession": "Pahlawan Nasional & Pelopor Emansipasi Wanita",
    "hints": [
      "Ia rutin berkirim surat dengan sahabat penanya di Belanda.",
      "Surat-surat perempuan asal Jepara ini terbit dalam Habis Gelap Terbitlah Terang.",
      "Hari kelahiran pejuang pendidikan perempuan ini diperingati setiap 21 April."
    ],
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/2/23/COLLECTIE_TROPENMUSEUM_Portret_van_Raden_Ajeng_Kartini_TMnr_10018776.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageSource": "Wikimedia Commons (Tropenmuseum)",
    "acceptedAnswers": [
      "Kartini",
      "RA Kartini",
      "R.A. Kartini",
      "Raden Ajeng Kartini"
    ]
  },
  {
    "id": "person_029",
    "name": "Cut Nyak Dien",
    "aliases": [
      "Cut Nyak Dhien",
      "Tjut Nja Dhien"
    ],
    "category": "history",
    "nationality": "Indonesia",
    "profession": "Pahlawan Nasional Pejuang Perang Aceh",
    "hints": [
      "Ia menghabiskan masa pengasingannya di Sumedang, Jawa Barat.",
      "Ia tetap memimpin perlawanan meski penglihatannya kian melemah.",
      "Pejuang perempuan Aceh ini melanjutkan perjuangan suaminya, Teuku Umar."
    ],
    "imageUrl": "https://www.biografiku.com/wp-content/uploads/2011/09/Cut-Nyak-Dhien-_-duniabebaz.com_.jpg",
    "imageSource": "Wikimedia Commons (Tropenmuseum)",
    "acceptedAnswers": [
      "Cut Nyak Dien",
      "Cut Nyak Dhien",
      "Tjut Nja Dhien"
    ]
  },
  {
    "id": "person_030",
    "name": "Mahatma Gandhi",
    "aliases": [
      "Gandhi",
      "Mohandas Karamchand Gandhi",
      "Bapu"
    ],
    "category": "history",
    "nationality": "India",
    "profession": "Pemimpin Spiritual & Pejuang Kemerdekaan India",
    "hints": [
      "Ia pernah bekerja sebagai pengacara di Afrika Selatan.",
      "Ia memimpin Pawai Garam menuju Dandi untuk menentang monopoli Inggris.",
      "Pemimpin kemerdekaan India ini memperjuangkan perlawanan tanpa kekerasan."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Mahatma-Gandhi%2C_studio%2C_1931.jpg/960px-Mahatma-Gandhi%2C_studio%2C_1931.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Mahatma Gandhi",
      "Gandhi",
      "Mohandas Gandhi",
      "Mohandas Karamchand Gandhi"
    ]
  },
  {
    "id": "person_031",
    "name": "Napoleon Bonaparte",
    "aliases": [
      "Napoleon"
    ],
    "category": "history",
    "nationality": "Prancis",
    "profession": "Kaisar Prancis & Tokoh Militer",
    "hints": [
      "Ia lahir di Pulau Korsika dan memulai karier militer di satuan artileri.",
      "Ia kembali berkuasa setelah melarikan diri dari Pulau Elba.",
      "Kaisar Prancis ini kalah dalam Pertempuran Waterloo pada 1815."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Jacques-Louis_David_-_The_Emperor_Napoleon_in_His_Study_at_the_Tuileries_-_Google_Art_Project.jpg/960px-Jacques-Louis_David_-_The_Emperor_Napoleon_in_His_Study_at_the_Tuileries_-_Google_Art_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Napoleon Bonaparte",
      "Napoleon"
    ]
  },
  {
    "id": "person_032",
    "name": "Albert Einstein",
    "aliases": [
      "Einstein"
    ],
    "category": "scientist",
    "nationality": "Jerman / Swiss / AS",
    "profession": "Fisikawan Teoretis",
    "hints": [
      "Ia pernah memeriksa permohonan paten di Bern, Swiss.",
      "Penjelasannya tentang efek fotolistrik mengantarkannya meraih Nobel Fisika.",
      "Fisikawan berambut acak-acakan ini merumuskan teori relativitas dan persamaan E = mc²."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Albert_Einstein_Head_cleaned.jpg/960px-Albert_Einstein_Head_cleaned.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Albert Einstein",
      "Einstein"
    ]
  },
  {
    "id": "person_033",
    "name": "Isaac Newton",
    "aliases": [
      "Newton",
      "Sir Isaac Newton"
    ],
    "category": "scientist",
    "nationality": "Inggris (Britania Raya)",
    "profession": "Fisikawan, Matematikawan & Astronom",
    "hints": [
      "Ia pernah memimpin lembaga pencetak uang logam Inggris.",
      "Dengan prisma, ia menguraikan cahaya putih menjadi berbagai warna.",
      "Kisah apel jatuh sering dikaitkan dengan gagasannya tentang gravitasi."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/960px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Isaac Newton",
      "Newton",
      "Sir Isaac Newton"
    ]
  },
  {
    "id": "person_034",
    "name": "Marie Curie",
    "aliases": [
      "Curie",
      "Madame Curie",
      "Maria Sklodowska-Curie"
    ],
    "category": "scientist",
    "nationality": "Polandia / Prancis",
    "profession": "Fisikawan & Kimiawan",
    "hints": [
      "Ia menamai salah satu unsur temuannya untuk menghormati tanah kelahirannya, Polandia.",
      "Bersama suaminya, ia menemukan polonium dan radium.",
      "Ia menjadi orang pertama yang meraih Nobel di bidang fisika dan kimia."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Marie_Curie_c._1920s.jpg/960px-Marie_Curie_c._1920s.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Marie Curie",
      "Curie",
      "Madame Curie",
      "Maria Sklodowska-Curie"
    ]
  },
  {
    "id": "person_035",
    "name": "Nikola Tesla",
    "aliases": [
      "Tesla"
    ],
    "category": "scientist",
    "nationality": "Serbia / Amerika Serikat",
    "profession": "Penemu, Insinyur Listrik & Visioner",
    "hints": [
      "Ia pernah bekerja di perusahaan milik Thomas Edison.",
      "Ia mengembangkan motor induksi yang menggunakan arus bolak-balik.",
      "Nama penemu kelahiran Smiljan ini dipakai sebagai merek mobil listrik yang dipimpin Elon Musk."
    ],
    "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/7/79/Tesla_circa_1890.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Nikola Tesla",
      "Tesla"
    ]
  },
  {
    "id": "person_036",
    "name": "Thomas Alva Edison",
    "aliases": [
      "Thomas Edison",
      "Edison"
    ],
    "category": "scientist",
    "nationality": "Amerika Serikat",
    "profession": "Penemu & Pengusaha",
    "hints": [
      "Ia membangun laboratorium tempat para penemu bekerja bersama di Menlo Park.",
      "Fonograf buatannya bisa merekam dan memutar kembali suara.",
      "Penemu Amerika ini mengembangkan lampu pijar yang tahan lama dan bisa dipasarkan."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Thomas_Edison2.jpg/960px-Thomas_Edison2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Thomas Edison",
      "Thomas Alva Edison",
      "Edison"
    ]
  },
  {
    "id": "person_037",
    "name": "Elon Musk",
    "aliases": [
      "Musk",
      "Elon Reeve Musk"
    ],
    "category": "other",
    "nationality": "Afrika Selatan / AS",
    "profession": "Pebisnis Teknologi & Pengusaha Visioner",
    "hints": [
      "Ia ikut mendirikan Zip2 bersama adiknya, Kimbal.",
      "Perusahaan antariksa miliknya mengembangkan roket Falcon 9.",
      "Bos Tesla dan SpaceX ini membeli Twitter lalu mengubah namanya menjadi X."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Elon_Musk_-_54820081119_%283x4_cropped%2C_Rule_of_thirds%29.jpg/960px-Elon_Musk_-_54820081119_%283x4_cropped%2C_Rule_of_thirds%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Elon Musk",
      "Musk",
      "Elon"
    ]
  },
  {
    "id": "person_038",
    "name": "Steve Jobs",
    "aliases": [
      "Jobs",
      "Steven Paul Jobs"
    ],
    "category": "other",
    "nationality": "Amerika Serikat",
    "profession": "Pendiri Apple Inc. & Visioner Desain",
    "hints": [
      "Ia pernah memimpin studio animasi yang menghasilkan Toy Story.",
      "Saat meluncurkan produk, ia sering memakai atasan hitam berleher tinggi.",
      "Pendiri Apple ini memperkenalkan iPhone pertama pada 2007."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Steve_Jobs_Headshot_2010_%28cropped_4%29.jpg/960px-Steve_Jobs_Headshot_2010_%28cropped_4%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Steve Jobs",
      "Jobs",
      "Steven Jobs"
    ]
  },
  {
    "id": "person_039",
    "name": "Bill Gates",
    "aliases": [
      "Gates",
      "William Henry Gates III"
    ],
    "category": "other",
    "nationality": "Amerika Serikat",
    "profession": "Pendiri Microsoft & Filantropis Dunia",
    "hints": [
      "Saat bersekolah di Lakeside, ia berteman dengan Paul Allen.",
      "Ia meninggalkan Harvard untuk membangun perusahaan perangkat lunak.",
      "Ia mendirikan Microsoft bersama Paul Allen dan ikut memopulerkan Windows."
    ],
    "imageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Bill_Gates_at_the_European_Commission_-_P067383-987995_%28cropped%29_5.jpg/960px-Bill_Gates_at_the_European_Commission_-_P067383-987995_%28cropped%29_5.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageSource": "Wikimedia Commons",
    "acceptedAnswers": [
      "Bill Gates",
      "Gates",
      "William Henry Gates"
    ]
  }
].concat(newPeople.map((person) => ({ ...person, category: person.category === 'music' ? 'singer' : person.category, imageSource: person.imageSource || 'Wikipedia / Wikimedia Commons' })));

const CATEGORY_MERGE = (category) => { if (category === 'president' || category === 'politician') return 'leader'; if (category === 'scientist' || category === 'history') return 'history'; if (category === 'music') return 'singer'; return category; };
export function getAllPeopleWithOverrides() { let overrides = {}; try { overrides = JSON.parse(localStorage.getItem('guesswho_people_overrides') || '{}'); } catch { overrides = {}; } let imageOverrides = {}; try { imageOverrides = JSON.parse(localStorage.getItem('guesswho_image_overrides') || '{}'); } catch {} const seen = new Set(); return FAMOUS_PEOPLE.map((p) => { const o = overrides[p.id] || {}; return { ...p, ...o, category: CATEGORY_MERGE(p.category), imageUrl: imageOverrides[p.id] ?? o.imageUrl ?? p.imageUrl, hints: Array.isArray(o.hints) ? o.hints : p.hints, acceptedAnswers: Array.isArray(o.acceptedAnswers) ? o.acceptedAnswers : p.acceptedAnswers }; }).filter((p) => { const key = String(p.name || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, ''); if (!key || seen.has(key)) return false; seen.add(key); return true; }); }
export function getGameQuestions(categoryId = 'all', count = 5) { let pool = getAllPeopleWithOverrides(); if (categoryId && categoryId !== 'all') pool = pool.filter((p) => p.category === CATEGORY_MERGE(categoryId)); for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; } return pool.slice(0, Math.min(count, pool.length)); }