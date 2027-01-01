
const $ = id => document.getElementById(id);

/* MOBILE NAVIGATION */

const menu = $('menu');
const nav = $('nav');

menu.onclick = () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
};

nav.onclick = e => {
  if (e.target.closest('a')) {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
};

/* CLASS 1–5 LEARNING HUB */

const titles = [
  'Little Explorers',
  'Happy Learners',
  'Smart Thinkers',
  'Young Achievers',
  'Future Innovators'
];

const desc = [
  'Phonics · Numbers · Colours',
  'Words · Sentences · Maths',
  'English · GK · Brain Games',
  'CM Kids · Activities',
  'Science · Logic · Reading'
];

const colors = [
  '#27895b',
  '#287db7',
  '#a16d16',
  '#8052b5',
  '#b14c42'
];

titles.forEach((t, i) => {

  const a = document.createElement('a');

  a.className = 'classcard';
  a.href = 'learning.html?class=' + (i + 1);

  a.style.setProperty('--accent', colors[i]);

  a.innerHTML = `
    <small>CLASS</small>
    <b>${i + 1}</b>
    <strong>${t}</strong>
    <small>${desc[i]}</small>
  `;

  $('classes').append(a);

});

/* WHATSAPP ADMISSION ENQUIRY */

$('whatsapp').href =
  'https://wa.me/919072915659?text=' +
  encodeURIComponent(
    'Hello, I would like to enquire about admission at Poyiloor Central LP School. Kindly share the admission details and school visit timings. Thank you.'
  );

/* STAFF DIRECTORY */

const staff = [
  {
    "name": "Sheeja",
    "role": "Class Teacher",
    "className": "LKG"
  },
  {
    "name": "Hasna",
    "role": "Class Teacher",
    "className": "UKG"
  },
  {
    "name": "Safraja M",
    "role": "Class Teacher",
    "className": "Grade 1"
  },
  {
    "name": "Shimji N K",
    "role": "Class Teacher",
    "className": "Grade 2"
  },
  {
    "name": "Jeeja P",
    "role": "Class Teacher",
    "className": "Grade 3"
  },
  {
    "name": "Saad Noushad VK K",
    "role": "Class Teacher",
    "className": "Grade 4"
  },
  {
    "name": "M K Rajan",
    "role": "Class Teacher",
    "className": "Grade 5"
  },
  {
    "name": "Nizar P K",
    "role": "Subject Teacher",
    "className": "Arabic"
  },
  {
    "name": "Sheena P C",
    "role": "Subject Teacher",
    "className": "IT"
  }
];

staff.forEach(s => {

  const a = document.createElement('article');

  a.style.cssText='border-top:3px solid #c6a15b;text-align:center;display:flex;flex-direction:column;align-items:center;gap:5px';
  if (!s.photo) { const avatar=document.createElement('div'); avatar.textContent=s.name.split(/\s+/).slice(0,2).map(n=>n[0]).join('').toUpperCase(); avatar.setAttribute('aria-hidden','true'); avatar.style.cssText='width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:#e7f1eb;color:#174f43;font-size:23px;font-weight:800;border:1px solid #c6a15b;margin-bottom:8px';a.append(avatar); }
  if (s.photo) {

    const img = document.createElement('img');

    img.src = s.photo;
    img.alt = s.name;
    img.loading = 'lazy';

    img.style.cssText =
      'width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px';

    a.append(img);

  }

  for (const [tag, val] of [
    ['h3', s.name],
    ['p', s.role],
    ['p', s.className]
  ]) {

    const el = document.createElement(tag);
    el.textContent = val;
    a.append(el);

  }

  if (s.phone) {

    const p = document.createElement('a');

    p.href = 'tel:' + s.phone;
    p.textContent = s.phone;

    a.append(p);

  }

  $('staffList').append(a);

});

if (staff.length) {
  $('staffNote').hidden = true;
}

/* CENTENARY LOGO */

const logo = new Image();

logo.onload = () => {

  $('centenaryMark').replaceChildren(logo);

  logo.alt = 'Centenary logo';

  logo.style.cssText =
    'max-width:100%;max-height:260px';

};

logo.src = 'centenary-logo.png';

/* DAILY WELCOME */

const quotes = [

  'Every day is a new opportunity to learn.',

  'Small steps lead to big achievements.',

  'Read a little, learn a lot.',

  'Kindness makes every classroom brighter.',

  'Ask questions and discover new ideas.'

];

function welcome() {

  const d = new Date();

  const fmt = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full'
  });

  $('date').textContent = fmt.format(d);

  const h = Number(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      hourCycle: 'h23'
    }).format(d)
  );

  $('greeting').textContent =
    h < 5 ? 'Welcome, young learners!' :
    h < 12 ? 'Good morning!' :
    h < 17 ? 'Good afternoon!' :
    'Good evening!';

  const key = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(d);

  const k =
    key.find(x => x.type === 'month').value +
    '-' +
    key.find(x => x.type === 'day').value;

  const special = {

    '01-26': 'Honour our Constitution.',

    '06-05': 'Protect nature today.',

    '06-19': 'Open a book and discover a new world.',

    '08-15': 'Celebrate freedom with responsibility.',

    '09-05': 'Teachers inspire us.',

    '10-02': 'Let truth and non-violence guide us.',

    '11-01': 'Celebrate our language and culture.',

    '11-14': 'Every child deserves love and learning.'

  };

  $('quote').textContent =
    special[k] ||
    quotes[
      Math.floor(
        (Date.now() + 19800000) / 86400000
      ) % quotes.length
    ];

}

welcome();

setInterval(welcome, 60000);

/* SCHOOL PHOTO GALLERY */

const schoolFolders = [
  [
    "Sports",
    [
      "sports-01.jpg",
      "sports-02.jpg"
    ]
  ],
  [
    "Annual Day",
    [
      "annual-day-01.jpg",
      "annual-day-02.jpg"
    ]
  ],
  [
    "KG Graduation",
    [
      "graduation-01.jpg",
      "graduation-02.jpg"
    ]
  ],
  [
    "Admission Day",
    [
      "admission-day-01.jpg",
      "admission-day-02.jpg"
    ]
  ],
  [
    "Iftar",
    [
      "iftar.jpg"
    ]
  ],
  [
    "Arabic Language Day",
    [
      "arabic-day-01.jpg",
      "arabic-day-02.jpg"
    ]
  ],
  [
    "Food Festival",
    [
      "food-fest-01.jpg",
      "food-fest-02.jpg",
      "food-fest-03.jpg"
    ]
  ],
  [
    "School Tour",
    [
      "school-tour.jpg"
    ]
  ],
  [
    "MERITE 2026",
    [
      "merite-01.jpg",
      "merite-02.jpg"
    ]
  ],
  [
    "Achievements",
    [
      "diary-achievement.jpg",
      "quiz-winners.jpg"
    ]
  ],
  [
    "KG Gala",
    [
      "kg-gala.jpg"
    ]
  ],
  [
    "Campus",
    [
      "campus.jpg",
      "school-front.jpg"
    ]
  ],
  [
    "Arts Festival",
    [
      "arts-fest-01.jpg.PNG",
      "arts-fest-02.PNG",
      "arts-fest-03.PNG",
      "arts-fest-04.PNG"
    ]
  ],
  [
    "MERITE Full Album",
    [
      "merite-2026/Cover.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%202.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%203.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%204.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%205.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%206.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%207.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%208.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%209.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2010.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2011.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2012.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2013.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2014.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2015.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2017.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2018.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2019.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2020.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2021.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2022.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2023.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2024.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2025.jpg",
      "merite-2026/MERITE%202026%20(Instagram%20Post%20(45))%20-%2026.jpg",
      "merite-2026/Photo-1.jpg"
    ]
  ]
];
const photoBase = "https://vcreations503-maker.github.io/Poyiloor-central-lp/";
const viewer = $('viewer');
const viewerImage = $('viewerImage');
const photoNumber = $('photoNumber');
const downloadPhoto = $('downloadPhoto');
const downloadStatus = $('downloadStatus');
let activePhotos = [];
let photoIndex = 0;
let touchStart;

function openSchoolFolder(index) {
  const [title, photos] = schoolFolders[index];
  activePhotos = photos;
  $('albumTitle').textContent = title;
  photoNumber.replaceChildren(...photos.map((_, i) => new Option(i + 1, i)));
  $('photoPicker').hidden = photos.length === 1;
  $('previousPhoto').hidden = photos.length === 1;
  $('nextPhoto').hidden = photos.length === 1;
  showPhoto(0);
  if (!viewer.open) viewer.showModal();
}

function showPhoto(index) {
  photoIndex = (index + activePhotos.length) % activePhotos.length;
  viewerImage.hidden = false;
  $('photoError').hidden = true;
  viewerImage.alt = $('albumTitle').textContent + ', photo ' + (photoIndex + 1);
  viewerImage.src = photoBase + activePhotos[photoIndex];
  photoNumber.value = photoIndex;
  $('counter').textContent = (photoIndex + 1) + ' / ' + activePhotos.length;
  downloadStatus.hidden = true;
}

$('closeViewer').onclick = () => viewer.close();
$('previousPhoto').onclick = () => showPhoto(photoIndex - 1);
$('nextPhoto').onclick = () => showPhoto(photoIndex + 1);
photoNumber.onchange = () => showPhoto(Number(photoNumber.value));
viewerImage.onerror = () => {
  viewerImage.hidden = true;
  $('photoError').hidden = false;
};

downloadPhoto.onclick = async () => {
  const url = viewerImage.src;
  downloadPhoto.disabled = true;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Photo download failed');
    const blobUrl = URL.createObjectURL(await response.blob());
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = decodeURIComponent(new URL(url).pathname.split('/').pop());
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
  } catch {
    downloadStatus.textContent = 'Download unavailable. Please try again.';
    downloadStatus.hidden = false;
  } finally {
    downloadPhoto.disabled = false;
  }
};

viewer.addEventListener('keydown', event => {
  if (event.target === photoNumber || activePhotos.length < 2) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(photoIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

viewerImage.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });

viewerImage.addEventListener('touchend', event => {
  if (!touchStart || event.touches.length || activePhotos.length < 2) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - touchStart.clientX;
  const dy = end.clientY - touchStart.clientY;
  touchStart = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    showPhoto(photoIndex + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

if (new URLSearchParams(location.search).get('album') === 'merite-2026') {
  openSchoolFolder(schoolFolders.length - 1);
}

/* YOUTUBE VIDEO GALLERY */

const videoIds = [

  'SHg-H3ZA1XQ',
  's2MHc2PL_yc',
  'xZz6aB0fHzs',
  'bCa94p0qLug',
  'Cpt3J_CtBK4',
  'DtsXdF_Sn-I',
  'CubqRy5rwPg'

];

videoIds.forEach((id, i) => {

  const a = document.createElement('article');

  const b = document.createElement('button');

  const img = document.createElement('img');

  const play = document.createElement('span');

  const title = document.createElement('h3');

  const label =
    'School Video ' +
    String(i + 1).padStart(2, '0');

  b.type = 'button';

  b.setAttribute('aria-label', 'Play ' + label);

  b.style.cssText = `
    position:relative;
    display:block;
    width:100%;
    padding:0;
    border:0;
    overflow:hidden;
    border-radius:12px;
    cursor:pointer;
    background:#123d32;
    aspect-ratio:16/9;
  `;

  img.src =
    'https://i.ytimg.com/vi/' +
    id +
    '/hqdefault.jpg';

  img.alt = label;

  img.loading = 'lazy';

  img.style.cssText = `
    width:100%;
    height:100%;
    object-fit:cover;
    display:block;
  `;

  play.textContent = '▶';

  play.style.cssText = `
    position:absolute;
    top:50%;
    left:50%;
    transform:translate(-50%,-50%);
    background:#e62117;
    color:white;
    border-radius:12px;
    padding:10px 22px;
    font-size:24px;
  `;

  b.append(img, play);

  title.textContent = label;

  b.onclick = () => {

    const f = document.createElement('iframe');

    f.className = 'video';

    f.style.cssText = `
      width:100%;
      aspect-ratio:16/9;
      border:0;
    `;

    f.src =
      'https://www.youtube-nocookie.com/embed/' +
      id +
      '?autoplay=1';

    f.title = label;

    f.allow =
      'autoplay; encrypted-media; picture-in-picture; fullscreen';

    f.allowFullscreen = true;

    b.replaceWith(f);

  };

  const direct = document.createElement('a');
  direct.className = 'school-video-link';
  direct.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);
  direct.target = '_blank';
  direct.rel = 'noopener noreferrer';
  direct.textContent = 'Watch on YouTube ↗';
  direct.setAttribute('aria-label', 'Watch ' + label + ' on YouTube (opens in a new tab)');

  a.append(b, title, direct);

  $('videoList').append(a);

});
