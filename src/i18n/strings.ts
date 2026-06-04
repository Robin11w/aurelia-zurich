export const languages = {
  de: 'Deutsch',
  en: 'English',
} as const;

export const defaultLang = 'de';

export type Lang = keyof typeof languages;

export const ui = {
  de: {
    'nav.home': 'Aurelia',
    'nav.menu': 'Karte',
    'nav.about': 'Konzept',
    'nav.reserve': 'Reservieren',
    'nav.contact': 'Kontakt',
    'cta.reserve': 'Tisch reservieren',
    'cta.menu': 'Zur Karte',
    'cta.call': 'Anrufen',

    'home.eyebrow': 'Restaurant · Zürich',
    'home.hero.line1': 'Eine stille',
    'home.hero.line2': 'Küche der',
    'home.hero.line3': 'Präzision.',
    'home.hero.lead': 'Im Herzen des Niederdorfs eröffnet sich ein Raum für sorgfältig komponierte Menüs, vier Gänge oder sieben — gegründet auf saisonale Schweizer Produkte und eine ruhige, durchdachte Handschrift.',
    'home.phil.eyebrow': 'Philosophie',
    'home.phil.title': 'Weniger Bestandteile.\nMehr Sorgfalt.',
    'home.phil.body': 'Wir kochen mit dem, was diese Jahreszeit verlangt. Forelle aus dem Klöntalersee, Heumilch aus dem Toggenburg, Wurzelgemüse aus Affoltern. Jedes Element auf dem Teller hat einen Grund, dort zu sein — und einen Bauern, der dafür einsteht.',
    'home.signature.eyebrow': 'Auswahl',
    'home.signature.title': 'Signaturen',
    'home.signature.lead': 'Drei Gerichte, die seit der Eröffnung auf der Karte bleiben — weil sie es verdienen.',
    'home.closing.title': 'Vier oder sieben Gänge.',
    'home.closing.subtitle': 'Jeden Abend ab 18 Uhr.',
    'home.closing.cta': 'Reservation anfragen',

    'menu.eyebrow': 'Aktuelle Saison · Herbst 2026',
    'menu.title': 'Die Karte',
    'menu.lead': 'Die Karte wechselt mit jeder Saison und in Teilen wöchentlich. Vier Gänge zu CHF 145, sieben Gänge zu CHF 245. Vegetarische Begleitung ist jederzeit möglich.',
    'menu.section.amuse': 'Zur Begrüssung',
    'menu.section.starters': 'Erste Gänge',
    'menu.section.mains': 'Hauptgänge',
    'menu.section.cheese': 'Affinierte Käse',
    'menu.section.desserts': 'Süsse Schlüsse',
    'menu.note': 'Allergien und Unverträglichkeiten bitte vor Ihrem Besuch mitteilen — wir bereiten gerne eine eigene Komposition für Sie zu.',

    'about.eyebrow': 'Über uns',
    'about.title': 'Eine kleine\nKüche in Zürich.',
    'about.lead': 'Aurelia eröffnete im Frühjahr 2024 als unaufgeregter Gegenentwurf — vierundzwanzig Plätze, ein Tisch der Chefs, drei Menüs pro Abend.',
    'about.chef.eyebrow': 'Küchenchef',
    'about.chef.name': 'Léon Maurer',
    'about.chef.body': 'Nach Stationen bei Igniv Bad Ragaz und Maaemo Oslo kehrte Léon 2023 in seine Heimatstadt zurück. Aurelia ist sein erstes eigenes Haus — eine Übersetzung skandinavischer Klarheit ins Alpine.',
    'about.values.title': 'Drei Überzeugungen',
    'about.values.1.title': 'Saison vor Anspruch',
    'about.values.1.body': 'Wir importieren nichts, was hier in Reichweite wächst oder lebt.',
    'about.values.2.title': 'Ruhe vor Spektakel',
    'about.values.2.body': 'Der Service ist still, aufmerksam, nie aufgeregt. Sie sollen denken können.',
    'about.values.3.title': 'Handwerk vor Show',
    'about.values.3.body': 'Jeder Schnitt, jede Reduktion, jede Marinade entsteht im Haus, von Hand.',

    'reserve.eyebrow': 'Reservation',
    'reserve.title': 'Ihr Tisch\nbei Aurelia.',
    'reserve.lead': 'Wir empfangen Sie von Dienstag bis Samstag, jeweils ab 18 Uhr. Sonntag und Montag bleibt die Küche geschlossen. Für Anfragen ausserhalb des Online-Formulars erreichen Sie uns direkt am Telefon.',
    'reserve.form.name': 'Name',
    'reserve.form.email': 'E-Mail',
    'reserve.form.phone': 'Telefon',
    'reserve.form.date': 'Datum',
    'reserve.form.time': 'Uhrzeit',
    'reserve.form.guests': 'Anzahl Gäste',
    'reserve.form.menu': 'Menü-Wunsch',
    'reserve.form.menu.4': 'Vier Gänge',
    'reserve.form.menu.7': 'Sieben Gänge',
    'reserve.form.menu.open': 'Noch offen',
    'reserve.form.notes': 'Anmerkungen, Allergien, Unverträglichkeiten',
    'reserve.form.submit': 'Anfrage senden',
    'reserve.form.disclaimer': 'Wir bestätigen Ihre Reservation persönlich per E-Mail innerhalb von 24 Stunden.',
    'reserve.alt.title': 'Lieber telefonisch?',
    'reserve.alt.body': 'Wir nehmen Reservationen täglich von 14 bis 22 Uhr persönlich entgegen.',

    'contact.eyebrow': 'Kontakt',
    'contact.title': 'Wo Sie\nuns finden.',
    'contact.address.title': 'Adresse',
    'contact.address.lines': ['Aurelia', 'Spiegelgasse 12', '8001 Zürich', 'Schweiz'],
    'contact.hours.title': 'Öffnungszeiten',
    'contact.hours.lines': ['Dienstag – Samstag', 'Küche ab 18:00', 'Letzte Bestellung 21:30', '', 'Sonntag & Montag geschlossen'],
    'contact.reach.title': 'Erreichbarkeit',
    'contact.transit': 'Tram 4 / 15 — Rudolf-Brun-Brücke · 3 Minuten zu Fuss',

    'footer.tagline': 'Eine stille Küche der Präzision.',
    'footer.copyright': 'Alle Rechte vorbehalten.',
    'footer.lang': 'Sprache',
  },
  en: {
    'nav.home': 'Aurelia',
    'nav.menu': 'Menu',
    'nav.about': 'Concept',
    'nav.reserve': 'Reservations',
    'nav.contact': 'Visit',
    'cta.reserve': 'Reserve a table',
    'cta.menu': 'See the menu',
    'cta.call': 'Call us',

    'home.eyebrow': 'Restaurant · Zürich',
    'home.hero.line1': 'A quiet',
    'home.hero.line2': 'kitchen of',
    'home.hero.line3': 'precision.',
    'home.hero.lead': 'In the heart of the Niederdorf, a small room for carefully composed menus — four courses or seven — built around seasonal Swiss produce and a calm, considered hand.',
    'home.phil.eyebrow': 'Philosophy',
    'home.phil.title': 'Fewer elements.\nMore care.',
    'home.phil.body': 'We cook with what the season offers. Trout from Klöntalersee, hay-milk from the Toggenburg, root vegetables from Affoltern. Every element on the plate has a reason — and a farmer behind it.',
    'home.signature.eyebrow': 'Selection',
    'home.signature.title': 'Signatures',
    'home.signature.lead': 'Three dishes that have stayed on the menu since opening — because they earned it.',
    'home.closing.title': 'Four or seven courses.',
    'home.closing.subtitle': 'Every evening from 18:00.',
    'home.closing.cta': 'Request a reservation',

    'menu.eyebrow': 'Current season · Autumn 2026',
    'menu.title': 'The menu',
    'menu.lead': 'The menu changes with each season and in parts weekly. Four courses CHF 145, seven courses CHF 245. A vegetarian accompaniment is possible at any time.',
    'menu.section.amuse': 'On arrival',
    'menu.section.starters': 'Openings',
    'menu.section.mains': 'Main courses',
    'menu.section.cheese': 'Aged cheeses',
    'menu.section.desserts': 'Sweet endings',
    'menu.note': 'Please share any allergies or intolerances before your visit — we are happy to prepare a tailored composition for you.',

    'about.eyebrow': 'About',
    'about.title': 'A small\nkitchen in Zürich.',
    'about.lead': 'Aurelia opened in spring 2024 as an unhurried counterpoint — twenty-four seats, a chefs table, three menus an evening.',
    'about.chef.eyebrow': 'Head chef',
    'about.chef.name': 'Léon Maurer',
    'about.chef.body': 'After years at Igniv Bad Ragaz and Maaemo Oslo, Léon returned to his hometown in 2023. Aurelia is his first house — a translation of Scandinavian clarity into an Alpine register.',
    'about.values.title': 'Three convictions',
    'about.values.1.title': 'Season over ambition',
    'about.values.1.body': 'We do not import what grows or lives within reach.',
    'about.values.2.title': 'Calm over spectacle',
    'about.values.2.body': 'Service is quiet and attentive, never theatrical. You should be able to think.',
    'about.values.3.title': 'Craft over show',
    'about.values.3.body': 'Every cut, every reduction, every marinade is made in-house, by hand.',

    'reserve.eyebrow': 'Reservation',
    'reserve.title': 'Your table\nat Aurelia.',
    'reserve.lead': 'We welcome guests Tuesday through Saturday from 18:00. Closed Sunday and Monday. For requests outside the form, please call us directly.',
    'reserve.form.name': 'Name',
    'reserve.form.email': 'Email',
    'reserve.form.phone': 'Phone',
    'reserve.form.date': 'Date',
    'reserve.form.time': 'Time',
    'reserve.form.guests': 'Guests',
    'reserve.form.menu': 'Menu preference',
    'reserve.form.menu.4': 'Four courses',
    'reserve.form.menu.7': 'Seven courses',
    'reserve.form.menu.open': 'Decide later',
    'reserve.form.notes': 'Notes, allergies, dietary requirements',
    'reserve.form.submit': 'Send request',
    'reserve.form.disclaimer': 'We confirm your reservation personally by email within 24 hours.',
    'reserve.alt.title': 'Prefer to call?',
    'reserve.alt.body': 'We take reservations personally, every day from 14:00 to 22:00.',

    'contact.eyebrow': 'Visit',
    'contact.title': 'Where to\nfind us.',
    'contact.address.title': 'Address',
    'contact.address.lines': ['Aurelia', 'Spiegelgasse 12', '8001 Zürich', 'Switzerland'],
    'contact.hours.title': 'Hours',
    'contact.hours.lines': ['Tuesday – Saturday', 'Kitchen from 18:00', 'Last order 21:30', '', 'Closed Sunday & Monday'],
    'contact.reach.title': 'Getting here',
    'contact.transit': 'Tram 4 / 15 — Rudolf-Brun-Brücke · 3 minutes on foot',

    'footer.tagline': 'A quiet kitchen of precision.',
    'footer.copyright': 'All rights reserved.',
    'footer.lang': 'Language',
  },
} as const;

export function useTranslations(lang: Lang) {
  return function t<K extends keyof typeof ui['de']>(key: K): (typeof ui)['de'][K] {
    return (ui[lang][key] ?? ui[defaultLang][key]) as (typeof ui)['de'][K];
  };
}

export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split('/');
  if (maybeLang in languages) return maybeLang as Lang;
  return defaultLang;
}

export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean === '/' ? '/' : clean;
  return clean === '/' ? '/en/' : `/en${clean}`;
}
