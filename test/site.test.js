const test = require('node:test');
const assert = require('node:assert/strict');
const content = require('../src/data/siteData');
const { renderSite, validatePage } = require('../scripts/build');

test('the current page has working local assets, unique IDs and internal links', async () => {
  assert.ok(validatePage(await renderSite()) > 0);
  assert.throws(() => validatePage('<a href="#missing">'), /Missing link target/);
  assert.throws(() => validatePage('<img data-src="assets/missing-photo.jpg">'), /Missing or empty/);
});

test('the first visible hero story supplies the image, tab and initial caption', async () => {
  const data = structuredClone(content);
  const story = { image: data.hero.stories[0].image, category: 'Field', title: 'Film & audio', description: 'On location' };
  data.hero.stories = [
    { visible: false, image: 'assets/hidden.jpg' },
    story,
    { ...story, id: 'next', title: 'Second story' }
  ];
  const html = await renderSite(data);
  validatePage(html);
  assert.doesNotMatch(html, /hidden\.jpg/);
  assert.match(html, /data-feed-next/);
  assert.match(html, /src="[^"]+" fetchpriority="high"/);
  assert.match(html, /id="vf-headline">Film &amp; audio</);
  assert.match(html, /data-feed-headline="Film &amp; audio"[^>]*>01<\/button>/);
  assert.deepEqual(
    Array.from(html.matchAll(/data-feed-img="([^"]+)"/g), m => m[1]),
    Array.from(html.matchAll(/data-feed-target="([^"]+)"/g), m => m[1])
  );
});

test('a visibility change updates cards, counts, navigation and the footer together', async () => {
  const data = structuredClone(content);
  data.servicesIntro.title = 'specialist';
  data.services = [
    { id: 'filming', title: 'Filming', summary: 'Events' },
    { id: 'editing', title: 'Editing', summary: 'Video', visible: false }
  ];
  data.clients = [{ name: 'Hidden partner', visible: false }];
  data.podcast.visible = false;
  data.impact.stories = [{ poster: true, image: data.company.logo, caption: 'Poster', alt: 'Award' }];
  const html = await renderSite(data);
  validatePage(html);
  assert.match(html, /id="filming"/);
  assert.match(html, /data-enquiry="filming"/);
  assert.match(html, /<option value="filming">Filming<\/option>/);
  assert.doesNotMatch(html, /data-enquiry="mentorship"|value="editing"|data-enquiry="guest"/);
  assert.match(html, /href="#filming"/);
  assert.match(html, /One specialist/);
  assert.doesNotMatch(html, /(?:id="|href="#)(editing|clients|podcast)"|Hidden partner|data-impact-story|class="impact-next"/);
  assert.match(html, /01 \/ 01/);
  data.services[0].visible = false;
  const empty = await renderSite(data);
  validatePage(empty);
  assert.doesNotMatch(empty, /id="services"|href="#services"|id="footer-services"/);
});

test('a single edit updates both menus, the featured video labels and the contact links', async () => {
  const data = structuredClone(content);
  data.navigation.values.label = 'How we work';
  data.company.phoneDisplay = '+254 700 000 001';
  data.podcast.visible = true;
  data.podcast.featuredStory = { title: 'New story', image: data.company.logo, youtubeUrl: data.podcast.youtubeUrl };
  data.podcast.episodes = [{ number: 1, guest: 'Hidden episode', visible: false }];
  const html = await renderSite(data);
  validatePage(html);
  assert.match(html, /data-nav-link>How we work</);
  assert.match(html, /data-mobile-link>How we work</);
  assert.equal(html.match(/New story/g).length, 3);
  assert.doesNotMatch(html, /Hidden episode|id="podcast-episodes-rail"/);
  assert.equal(html.match(/tel:\+254700000001/g).length, 2);
  assert.equal(html.match(/wa\.me\/254700000001/g).length, 3);
});

test('hero thumbnails, responsive candidates and service photos use the build outputs', async () => {
  const data = structuredClone(content);
  const photo = data.hero.stories[0].image;
  data.hero.stories = [{ image: photo, title: 'First' }, { image: photo, title: 'Second' }];
  data.services = [{ id: 'mentorship', title: 'Mentorship', image: photo, imageAlt: 'Filming outdoors' }];
  const html = await renderSite(data);
  assert.equal(html.match(/data-preview="assets\/optimized\/[^"]+\.webp"/g).length, 2);
  assert.match(html, /data-srcset="assets\/optimized\//);
  assert.match(html, /class="service-card__photo"[^>]*alt="Filming outdoors"/);
  assert.match(html, /class="hero-mentorship" data-enquiry="mentorship"/);
  assert.throws(() => validatePage('<img srcset="assets/missing.webp 960w">'), /Missing or empty/);
  assert.equal(data.services[0].photo, undefined);
});

test('Impact can show photographs without publishing unverified numbers', async () => {
  const data = structuredClone(content);
  data.impact.visible = true;
  data.impact.stories = [{ image: data.company.logo, title: 'Participants', figure: '999+' }];
  data.impact.showFigures = false;
  const page = await renderSite(data);
  assert.match(page, /Participants/);
  assert.doesNotMatch(page, /999\+/);
  data.impact.showFigures = true;
  assert.match(await renderSite(data), /999\+/);
});
