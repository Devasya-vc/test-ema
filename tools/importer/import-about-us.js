/* global WebImporter */

/**
 * Import script for the "About Us" demo page.
 *
 * Unlike a migration import (which transforms a live source page), this script
 * BUILDS the About Us content from scratch. The bulk-import runner navigates to
 * any local URL, then calls transformDOM below. We ignore the source document and
 * assemble a fresh <main> with the sections, default content, and blocks we want.
 *
 * The resulting DOM is converted to markdown and written to content/about-us.plain.html.
 */

// Demo images already hosted for this project's preview (render without extra uploads).
const IMG_HERO = 'https://main--mysite--aemtutorial.aem.page/media_198e23b1db7523411c3dac33c9d58363ef0805cbf.jpg?width=2000&format=jpg&optimize=medium';
const IMG_MISSION = 'https://main--mysite--aemtutorial.aem.page/media_17e9dd0aae03d62b8ebe2159b154d6824ef55732d.png?width=750&format=png&optimize=medium';
const IMG_VALUE_1 = 'https://main--mysite--aemtutorial.aem.page/media_10d2145a1bd4a2c1808b6a3aa5f4d678f4fd77c62.jpg?width=750&format=jpg&optimize=medium';
const IMG_VALUE_2 = 'https://main--mysite--aemtutorial.aem.page/media_1fa6f697de17429a7e9d0a36e5cf954884071248f.jpg?width=750&format=jpg&optimize=medium';
const IMG_VALUE_3 = 'https://main--mysite--aemtutorial.aem.page/media_1efac94231677ba3de8ad093c207eef1d3c430c0d.jpg?width=750&format=jpg&optimize=medium';

/**
 * Create an <img> element.
 */
function img(document, src, alt) {
  const el = document.createElement('img');
  el.src = src;
  el.alt = alt;
  return el;
}

/**
 * Append a section separator (---) so the importer starts a new section.
 */
function addSectionBreak(document, main) {
  main.append(document.createElement('hr'));
}

const importConfig = {
  transformDOM: ({ document }) => {
    const main = document.createElement('main');

    // ---------------------------------------------------------------
    // Section 1: Hero — image + heading + intro (default content)
    // ---------------------------------------------------------------
    main.append(img(document, IMG_HERO, 'Our team collaborating'));

    const h1 = document.createElement('h1');
    h1.textContent = 'About Us';
    main.append(h1);

    const heroLede = document.createElement('p');
    heroLede.textContent = 'We build fast, delightful web experiences that help our customers grow. '
      + 'Since day one, our mission has been to make publishing on the web simple, quick, and reliable.';
    main.append(heroLede);

    addSectionBreak(document, main);

    // ---------------------------------------------------------------
    // Section 2: Our Story (default content)
    // ---------------------------------------------------------------
    const storyH = document.createElement('h2');
    storyH.textContent = 'Our Story';
    main.append(storyH);

    const story1 = document.createElement('p');
    story1.textContent = 'What started as a small group of engineers and designers has grown into a passionate '
      + 'team united by a shared belief: great content deserves great performance. We set out to remove the '
      + 'friction between authors and the web, and we have been refining that craft ever since.';
    main.append(story1);

    const story2 = document.createElement('p');
    story2.textContent = 'Today we partner with organizations of every size to deliver experiences that load '
      + 'instantly, scale effortlessly, and are a joy to author.';
    main.append(story2);

    addSectionBreak(document, main);

    // ---------------------------------------------------------------
    // Section 3: Mission — Columns block (text + image)
    // ---------------------------------------------------------------
    const missionText = document.createElement('div');
    const missionH = document.createElement('h3');
    missionH.textContent = 'Our Mission';
    missionText.append(missionH);
    const missionP = document.createElement('p');
    missionP.textContent = 'To empower every team to publish more content, in less time, with smaller teams — '
      + 'without ever compromising on speed or quality.';
    missionText.append(missionP);

    const missionImgCell = document.createElement('div');
    missionImgCell.append(img(document, IMG_MISSION, 'Our mission'));

    const columns = WebImporter.DOMUtils.createTable([
      ['Columns'],
      [missionText, missionImgCell],
    ], document);
    main.append(columns);

    addSectionBreak(document, main);

    // ---------------------------------------------------------------
    // Section 4: Values — Cards block
    // ---------------------------------------------------------------
    const valuesH = document.createElement('h2');
    valuesH.textContent = 'What We Value';
    main.append(valuesH);

    const card = (src, alt, title, body) => {
      const imgCell = document.createElement('div');
      imgCell.append(img(document, src, alt));
      const textCell = document.createElement('div');
      const t = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = title;
      t.append(strong);
      const b = document.createElement('p');
      b.textContent = body;
      textCell.append(t, b);
      return [imgCell, textCell];
    };

    const cards = WebImporter.DOMUtils.createTable([
      ['Cards'],
      card(IMG_VALUE_1, 'Speed', 'Speed', 'We obsess over performance so your visitors never wait.'),
      card(IMG_VALUE_2, 'Scale', 'Scale', 'Our platform grows with you, from a single page to millions.'),
      card(IMG_VALUE_3, 'Simplicity', 'Simplicity', 'Authoring should feel effortless — no training required.'),
    ], document);
    main.append(cards);

    addSectionBreak(document, main);

    // ---------------------------------------------------------------
    // Section 5: Call to action (default content) + back home link
    // ---------------------------------------------------------------
    const ctaH = document.createElement('h2');
    ctaH.textContent = 'Get in Touch';
    main.append(ctaH);

    const ctaP = document.createElement('p');
    ctaP.textContent = 'Want to learn more about how we work? We would love to hear from you.';
    main.append(ctaP);

    const homeP = document.createElement('p');
    const homeLink = document.createElement('a');
    homeLink.href = '/';
    homeLink.textContent = 'Back to Home';
    homeP.append(homeLink);
    main.append(homeP);

    // Page metadata block
    const metadata = WebImporter.DOMUtils.createTable([
      ['Metadata'],
      ['Title', 'About Us | AEM Boilerplate'],
      ['Description', 'Learn about our mission, our story, and the values that drive us.'],
    ], document);
    main.append(metadata);

    return main;
  },

  generateDocumentPath: () => '/about-us',
};

export default importConfig;

// Expose for browser/debugging context
if (typeof window !== 'undefined') {
  window.IMPORT_CONFIG = importConfig;
}
