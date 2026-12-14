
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

const albums = {

  arts: [
    'arts-fest-01.jpg.PNG',
    'arts-fest-02.PNG',
    'arts-fest-03.PNG',
    'arts-fest-04.PNG'
  ],

  campus: [
    'school-front.jpg'
  ]

};

const viewer = $('viewer');

let active = [];
let pos = 0;
let start = 0;

function openAlbum(k) {

  active = albums[k];
  pos = 0;

  $('albumTitle').textContent =
    k === 'arts' ? 'Arts Festival' : 'Our Campus';

  viewer.showModal();

  showPhoto();

}

function showPhoto() {

  $('viewerImage').src = active[pos];

  $('counter').textContent =
    (pos + 1) + ' / ' + active.length;

}

function changePhoto(n) {

  pos = (pos + n + active.length) % active.length;

  showPhoto();

}

viewer.addEventListener('keydown', e => {

  if (e.key === 'ArrowLeft') changePhoto(-1);

  if (e.key === 'ArrowRight') changePhoto(1);

});

viewer.addEventListener('touchstart', e => {

  start = e.changedTouches[0].clientX;

}, { passive: true });

viewer.addEventListener('touchend', e => {

  let d = e.changedTouches[0].clientX - start;

  if (Math.abs(d) > 50) {
    changePhoto(d < 0 ? 1 : -1);
  }

}, { passive: true });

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

  a.append(b, title);

  $('videoList').append(a);

});
