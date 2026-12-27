// Builds the four static pages: node build.js
// Set the public contact address and the owner name here.
const EMAIL = 'huntygames.studio@gmail.com';
const OWNER = 'Tomasz Kula';
const UPDATED = '2026-12-27';
const fs = require('fs'), path = require('path');

const GAMES = [
  { img: 'skip-it', name: 'Skip It!', color: '#1f7f88', en: 'Throw a stone and tap at every bounce.', pl: 'Rzuć kamień i stukaj przy każdym odbiciu.' },
  { img: 'swing-and-wreck', name: 'Swing & Wreck', color: '#c8390f', en: 'Swing the ball, knock the house down.', pl: 'Rozbujaj kulę i zburz cały dom.' },
  { img: 'cliffbrake', name: 'Cliffbrake', color: '#7b3f98', early: true, en: 'Brake at the very edge of the cliff.', pl: 'Zahamuj na samej krawędzi klifu.' },
  { img: 'snowball-smash', name: 'Snowball Smash', color: '#2f50c8', en: 'Roll downhill, grow and smash it all.', pl: 'Tocz się w dół, rośnij i rozbijaj wszystko.' },
  { img: 'wonky-floors', name: 'Wonky Floors', color: '#2c7544', en: 'Stack the floors before they topple.', pl: 'Układaj piętra, zanim wieża runie.' },
];

const T = {
  en: {
    home: './', other: 'pl/', otherName: 'Polski', games: 'Games', contact: 'Contact', privacy: 'Privacy policy',
    title: 'Hunty Games', desc: 'Hunty Games is a one-person studio from Poland making small, quick mobile games.',
    h1: 'Small games for spare minutes', lead: 'Hunty Games is a one-person studio from Poland. Easy to start, over in a minute, hard to put down.',
    soon: 'Coming to Google Play', early: 'Coming soon', shot: n => `${n}: start screen`,
    aboutH: 'One person, one arcade', about: ['Every game here is made by Hunty, also known as Tomasz Kula. Each one has a single idea and one simple control, so you can play it on the bus or in a queue.', 'All games are in English and Polish.'],
    contactH: 'Write to me', contactP: 'Found a bug, have an idea or want to work together?',
    policy: {
      h1: 'Privacy policy', updated: 'Last updated',
      intro: 'This policy covers the mobile games published by Hunty Games and this website.',
      s: [
        ['Who is responsible for your data', ['Hunty Games is run by {owner}, a sole trader registered in Poland. Contact: {mail}.']],
        ['This website', ['This website uses no cookies, analytics or ads. It is hosted on GitHub Pages, and GitHub may log visitors\' IP addresses for security. See the {github}.']],
        ['What the games may collect', ['You do not need an account to play, and the games do not ask for your name, contacts, photos or location. Your progress is saved on your device.', 'Depending on the game, the services below may process:', ['Usage data, such as levels played, results and session length.', 'Device data, such as model, system version, language and approximate country.', 'Identifiers, such as an app instance ID or advertising ID.', 'Purchase confirmations. Google Play handles payments and we never see your card details.']]],
        ['What it is used for', [['Fixing bugs and balancing the games.', 'Showing ads that keep the games free.', 'Delivering purchases.'], 'The legal basis is your consent for personalised ads and for analytics where consent is required, performance of a contract for purchases, and our legitimate interest in keeping the games working and secure.']],
        ['Services we use', ['A game may use Google Firebase (analytics and remote settings), Google AdMob (ads) and Google Play (downloads and purchases). They process data under the {google}. The Data safety section of each game on Google Play shows what that game uses.', 'Google may process data outside the European Economic Area, using the safeguards described in its policy.']],
        ['How long data is kept', ['Progress stays on your device until you delete the game or clear its data. Analytics data is kept for up to 14 months. Purchase records are kept as long as tax law requires.']],
        ['Your choices and rights', ['You can reset or delete your advertising ID in Android settings, and change your ad consent in games that ask for it.', 'You may ask for access to your data, its correction, deletion, restriction or transfer, object to its use, and withdraw consent at any time. Write to {mail}. You can also complain to your data protection authority. In Poland it is the President of the Personal Data Protection Office (UODO).']],
        ['Children', ['The games are made for a general audience and are not directed at children under 13. If you believe a child has sent us personal data, write to us and we will delete it.']],
        ['Changes', ['If this policy changes, the new version will appear on this page with a new date.']],
      ],
      github: ['GitHub privacy statement', 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement'], google: ['Google privacy policy', 'https://policies.google.com/privacy?hl=en'],
    },
  },
  pl: {
    home: './', other: '../', otherName: 'English', games: 'Gry', contact: 'Kontakt', privacy: 'Polityka prywatności',
    title: 'Hunty Games', desc: 'Hunty Games to jednoosobowe studio z Polski, które robi małe, szybkie gry mobilne.',
    h1: 'Małe gry na wolną chwilę', lead: 'Hunty Games to jednoosobowe studio z Polski. Zaczynasz od razu, kończysz po minucie i chcesz jeszcze raz.',
    soon: 'Wkrótce w Google Play', early: 'Wkrótce', shot: n => `${n}: ekran startowy`,
    aboutH: 'Jeden człowiek, jeden salon gier', about: ['Wszystkie gry robi tu Hunty, czyli Tomasz Kula. Każda ma jeden pomysł i jedno proste sterowanie, więc zagrasz w autobusie albo w kolejce.', 'Wszystkie gry są po polsku i po angielsku.'],
    contactH: 'Napisz do mnie', contactP: 'Coś nie działa, masz pomysł albo chcesz coś zrobić razem?',
    policy: {
      h1: 'Polityka prywatności', updated: 'Ostatnia zmiana',
      intro: 'Ta polityka dotyczy gier mobilnych wydawanych przez Hunty Games oraz tej strony.',
      s: [
        ['Kto odpowiada za Twoje dane', ['Administratorem danych jest {owner}, prowadzący w Polsce jednoosobową działalność gospodarczą jako Hunty Games. Kontakt: {mail}.']],
        ['Ta strona', ['Strona nie używa plików cookie, analityki ani reklam. Działa na GitHub Pages, a GitHub może zapisywać adresy IP odwiedzających ze względów bezpieczeństwa. Szczegóły: {github}.']],
        ['Co mogą zbierać gry', ['Do gry nie potrzebujesz konta. Gry nie pytają o imię, kontakty, zdjęcia ani lokalizację. Postęp zapisuje się na Twoim urządzeniu.', 'Zależnie od gry usługi wymienione niżej mogą przetwarzać:', ['Dane o graniu, np. rozegrane poziomy, wyniki i czas gry.', 'Dane o urządzeniu, np. model, wersję systemu, język i przybliżony kraj.', 'Identyfikatory, np. identyfikator instalacji lub identyfikator reklamowy.', 'Potwierdzenia zakupów. Płatności obsługuje Google Play, a my nie widzimy danych karty.']]],
        ['Do czego służą dane', [['Naprawianie błędów i balans gier.', 'Wyświetlanie reklam, dzięki którym gry są darmowe.', 'Realizacja zakupów.'], 'Podstawą prawną jest Twoja zgoda na reklamy spersonalizowane oraz na analitykę tam, gdzie jest wymagana, wykonanie umowy przy zakupach oraz nasz uzasadniony interes, czyli działanie i bezpieczeństwo gier.']],
        ['Usługi, z których korzystamy', ['Gra może używać Google Firebase (analityka i zdalne ustawienia), Google AdMob (reklamy) i Google Play (pobieranie i zakupy). Przetwarzają one dane zgodnie z dokumentem: {google}. Sekcja „Bezpieczeństwo danych” przy każdej grze w Google Play pokazuje, czego używa dana gra.', 'Google może przetwarzać dane poza Europejskim Obszarem Gospodarczym, stosując zabezpieczenia opisane w swojej polityce.']],
        ['Jak długo przechowujemy dane', ['Postęp zostaje na urządzeniu, dopóki nie usuniesz gry lub jej danych. Dane analityczne są przechowywane do 14 miesięcy. Dane o zakupach przechowujemy tak długo, jak wymagają tego przepisy podatkowe.']],
        ['Twoje prawa i ustawienia', ['Identyfikator reklamowy możesz zresetować lub usunąć w ustawieniach Androida, a zgodę na reklamy zmienić w grach, które o nią pytają.', 'Możesz zażądać dostępu do danych, ich poprawienia, usunięcia, ograniczenia lub przeniesienia, sprzeciwić się ich użyciu i w każdej chwili wycofać zgodę. Napisz na {mail}. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (UODO).']],
        ['Dzieci', ['Gry są przeznaczone dla szerokiego grona odbiorców i nie są kierowane do dzieci poniżej 13 lat. Jeśli uważasz, że dziecko przekazało nam dane osobowe, napisz, a je usuniemy.']],
        ['Zmiany', ['Jeśli polityka się zmieni, nowa wersja pojawi się na tej stronie z nową datą.']],
      ],
      github: ['polityka prywatności GitHub', 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement'], google: ['polityka prywatności Google', 'https://policies.google.com/privacy?hl=pl'],
    },
  },
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const mail = cls => `<a${cls ? ` class="${cls}"` : ''} href="mailto:${EMAIL}">${EMAIL}</a>`;

function page(lang, file, title, desc, bodyClass, content) {
  const t = T[lang], root = lang === 'en' ? '' : '../', self = file === 'index.html' ? '' : file;
  const alt = `${t.other}${self}`;
  const nav = `<nav class="wrap"><a class="brand" href="${t.home}"><img src="${root}img/logo.svg" alt="" width="44" height="44">Hunty Games</a><a href="${t.home}#games">${t.games}</a><a href="${t.home}#contact">${t.contact}</a><a href="${alt}" lang="${lang === 'en' ? 'pl' : 'en'}">${t.otherName}</a></nav>`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#ffc22e">
<link rel="alternate" hreflang="${lang === 'en' ? 'pl' : 'en'}" href="${alt}">
<link rel="icon" href="${root}img/logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}style.css">
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
<header>${nav}</header>
${content}
<footer><div class="wrap"><span>© 2026 Hunty Games</span><a href="privacy.html">${t.privacy}</a></div></footer>
</body>
</html>
`;
}

function home(lang) {
  const t = T[lang], root = lang === 'en' ? '' : '../';
  const cabs = GAMES.map(g => `<li class="cab" style="--c:${g.color}"><h2>${esc(g.name)}</h2><img src="${root}img/${g.img}.webp" width="720" height="720" alt="${esc(t.shot(g.name))}"><div class="desk"><i></i></div><div class="base"><p>${g[lang]}</p><span class="soon">${g.early ? t.early : t.soon}</span></div></li>`).join('\n');
  return page(lang, 'index.html', t.title, t.desc, '', `<main>
<div class="wrap"><div class="intro"><h1>${t.h1}</h1><p>${t.lead}</p></div></div>
<section class="room" id="games" aria-label="${t.games}"><div class="wrap"><ul class="row">
${cabs}
</ul></div></section>
<section class="about"><div class="wrap"><div><h2>${t.aboutH}</h2>${t.about.map(p => `<p>${p}</p>`).join('')}</div><div id="contact"><h2>${t.contactH}</h2><p>${t.contactP}</p>${mail('mail')}</div></div></section>
</main>`);
}

function policy(lang) {
  const t = T[lang], p = t.policy, link = ([n, u]) => `<a href="${u}">${n}</a>`;
  const fill = s => s.replace('{owner}', OWNER).replace('{mail}', mail()).replace('{github}', link(p.github)).replace('{google}', link(p.google));
  const part = x => Array.isArray(x) ? `<ul>${x.map(i => `<li>${fill(i)}</li>`).join('')}</ul>` : `<p>${fill(x)}</p>`;
  return page(lang, 'privacy.html', `${t.privacy} | Hunty Games`, p.intro, 'doc', `<main class="wrap"><h1>${p.h1}</h1><p>${p.updated}: ${UPDATED}</p><p>${p.intro}</p>${p.s.map(([h, b]) => `<h2>${h}</h2>${b.map(part).join('')}`).join('\n')}</main>`);
}

for (const lang of ['en', 'pl']) {
  const dir = path.join(__dirname, lang === 'en' ? '' : 'pl');
  fs.writeFileSync(path.join(dir, 'index.html'), home(lang));
  fs.writeFileSync(path.join(dir, 'privacy.html'), policy(lang));
}
console.log('Built');
