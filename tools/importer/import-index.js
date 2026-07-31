/* global WebImporter */

/**
 * Import script for the home (index) page.
 *
 * Rebuilds the existing index content faithfully and adds an "About Us" link so
 * the home page connects to the new /about-us page. Output is written to
 * content/index.plain.html.
 */

const BASE = 'https://main--mysite--aemtutorial.aem.page';
const IMG = {
  hero: `${BASE}/media_198e23b1db7523411c3dac33c9d58363ef0805cbf.jpg?width=2000&format=jpg&optimize=medium`,
  greenHelix: `${BASE}/media_17e9dd0aae03d62b8ebe2159b154d6824ef55732d.png?width=750&format=png&optimize=medium`,
  yellowHelix: `${BASE}/media_1729f1ee89b0906b7c66c98c778581dae957f641c.png?width=750&format=png&optimize=medium`,
  card1: `${BASE}/media_10d2145a1bd4a2c1808b6a3aa5f4d678f4fd77c62.jpg?width=750&format=jpg&optimize=medium`,
  card2: `${BASE}/media_1fa6f697de17429a7e9d0a36e5cf954884071248f.jpg?width=750&format=jpg&optimize=medium`,
  card3: `${BASE}/media_1efac94231677ba3de8ad093c207eef1d3c430c0d.jpg?width=750&format=jpg&optimize=medium`,
  card4: `${BASE}/media_14693ba3c19e0f6b7ff583d60f3b8385d0e2a0182.jpg?width=750&format=jpg&optimize=medium`,
  card5: `${BASE}/media_182a53ba04f2bd7151a3b5c632a45f31ceab073eb.jpg?width=750&format=jpg&optimize=medium`,
  card6: `${BASE}/media_1a28494cd8f002e18c2aa02997fe23850e157dba0.jpg?width=750&format=jpg&optimize=medium`,
  card7: `${BASE}/media_119f4735f434eb745cdd5a0d56f002bfddfb6ff3c.jpg?width=750&format=jpg&optimize=medium`,
};

function img(document, src, alt) {
  const node = document.createElement('img');
  node.src = src;
  node.alt = alt || '';
  return node;
}

function el(document, tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

const importConfig = {
  transformDOM: ({ document }) => {
    const main = document.createElement('main');

    // ---------------------------------------------------------------
    // Section 1: Hero + columns (existing content)
    // ---------------------------------------------------------------
    main.append(img(document, IMG.hero, 'Decorative double Helix'));
    main.append(el(document, 'h1', 'Congrats, you are ready to go!'));
    main.append(el(document, 'p', 'Your forked repo is set up as an AEM Project and you are ready to start developing.'));

    const tut = el(document, 'p', 'See the full tutorial here: ');
    const tutLink = document.createElement('a');
    tutLink.href = 'https://www.aem.live/tutorial';
    tutLink.textContent = 'https://www.aem.live/tutorial';
    tut.append(tutLink);
    main.append(tut);

    main.append(el(document, 'h2', 'This is another headline here for more content'));

    // Columns block (text list + image, image + preview link)
    const col1 = document.createElement('div');
    col1.append(el(document, 'p', 'Columns block'));
    const ul = document.createElement('ul');
    ['One', 'Two', 'Three'].forEach((t) => ul.append(el(document, 'li', t)));
    col1.append(ul);
    const liveP = document.createElement('p');
    const liveA = document.createElement('a');
    liveA.href = 'https://main--aem-boilerplate--adobe.hlx.live/';
    liveA.textContent = 'Live';
    liveP.append(liveA);
    col1.append(liveP);

    const col2 = document.createElement('div');
    col2.append(img(document, IMG.greenHelix, 'green double Helix'));

    const col3 = document.createElement('div');
    col3.append(img(document, IMG.yellowHelix, 'Yellow Double Helix'));

    const col4 = document.createElement('div');
    col4.append(el(document, 'p', 'Or you can just view the preview'));
    const prevP = document.createElement('p');
    const prevA = document.createElement('a');
    prevA.href = 'https://main--aem-boilerplate--adobe.hlx.page/';
    prevA.append(el(document, 'em', 'Preview'));
    prevP.append(prevA);
    col4.append(prevP);

    const columns = WebImporter.DOMUtils.createTable([
      ['Columns'],
      [col1, col2],
      [col3, col4],
    ], document);
    main.append(columns);

    main.append(document.createElement('hr'));

    // ---------------------------------------------------------------
    // Section 2: Highlights (cards) with highlight section style
    // ---------------------------------------------------------------
    main.append(el(document, 'h2', 'Boilerplate Highlights?'));
    main.append(el(document, 'p', 'Find some of our favorite staff picks below:'));

    const card = (src, alt, title, body) => {
      const imgCell = document.createElement('div');
      imgCell.append(img(document, src, alt));
      const textCell = document.createElement('div');
      const t = document.createElement('p');
      t.append(el(document, 'strong', title));
      textCell.append(t, el(document, 'p', body));
      return [imgCell, textCell];
    };

    const cards = WebImporter.DOMUtils.createTable([
      ['Cards'],
      card(IMG.card1, 'A fast-moving Tunnel', 'Unmatched speed', 'AEM is the fastest way to publish, create, and serve websites'),
      card(IMG.card2, 'An iceberg', 'Content at scale', 'AEM allows you to publish more content in shorter time with smaller teams'),
      card(IMG.card3, 'Doors with light in the dark', 'Uncertainty eliminated', 'Preview content at 100% fidelity, get predictable content velocity, and shorten project durations'),
      card(IMG.card4, 'A group of people around a Table', 'Widen the talent pool', 'Authors on AEM use Microsoft Word, Excel or Google Docs and need no training'),
      card(IMG.card5, 'HTML code in a code editor', 'The low-code way to developer productivity', 'Say goodbye to complex APIs spanning multiple languages. Anyone with a little bit of HTML, CSS, and JS can build a site on AEM.'),
      card(IMG.card6, 'A rocket and a headless suit', 'Headless is here', 'Go directly from Microsoft Excel or Google Sheets to the web in mere seconds. Sanitize and collect form data at extreme scale with AEM Forms.'),
      card(IMG.card7, 'A dial with a hand on it', 'Peak performance', "Use AEM's serverless architecture to meet any traffic need. Use AEM's PageSpeed Insights Github action to evaluate every Pull-Request for Lighthouse Score."),
    ], document);
    main.append(cards);

    const sectionMeta = WebImporter.DOMUtils.createTable([
      ['Section Metadata'],
      ['Style', 'highlight'],
    ], document);
    main.append(sectionMeta);

    main.append(document.createElement('hr'));

    // ---------------------------------------------------------------
    // Section 3: NEW — Learn more about us (links to /about-us)
    // ---------------------------------------------------------------
    main.append(el(document, 'h2', 'Learn More About Us'));
    main.append(el(document, 'p', 'Curious who is behind this project? Discover our story, mission, and values.'));

    const aboutP = document.createElement('p');
    const aboutA = document.createElement('a');
    aboutA.href = '/about-us';
    aboutA.title = 'About Us';
    aboutA.textContent = 'About Us';
    aboutP.append(aboutA);
    main.append(aboutP);

    // ---------------------------------------------------------------
    // Page metadata
    // ---------------------------------------------------------------
    const metadata = WebImporter.DOMUtils.createTable([
      ['Metadata'],
      ['Title', 'Home | AEM Boilerplate'],
      ['Description', 'Use this template repository as the starting point for new AEM projects.'],
    ], document);
    main.append(metadata);

    return main;
  },

  generateDocumentPath: () => '/index',
};

export default importConfig;

if (typeof window !== 'undefined') {
  window.IMPORT_CONFIG = importConfig;
}
