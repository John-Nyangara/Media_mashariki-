// Filter before rendering so each section, link and counter uses the same list.
const visible = item => item.visible !== false;
const countWords = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

function prepareSite(data) {
  const stories = data.hero.stories.filter(visible).map((story, i) => ({
    ...story,
    id: story.id || 'story-' + (i + 1)
  }));
  const services = data.services.filter(visible).map(service => ({ ...service }));
  const clients = data.clients.filter(visible);
  const corePillars = data.corePillars.filter(visible);
  const impact = { ...data.impact, stories: data.impact.stories.filter(visible) };
  const podcast = visible(data.podcast) ? {
    ...data.podcast,
    featuredStory: data.podcast.featuredStory?.visible === false ? null : data.podcast.featuredStory,
    episodes: data.podcast.episodes.filter(visible).sort((a, b) => b.number - a.number)
  } : null;
  const available = {
    pillars: corePillars.length,
    impact: visible(impact) && impact.stories.length,
    services: services.length,
    podcast: Boolean(podcast),
    clients: clients.length
  };
  const sections = Object.entries(data.navigation)
    .filter(([id]) => available[id] ?? true)
    .map(([id, link]) => ({ id, ...link }));

  return {
    ...data,
    sections,
    company: {
      ...data.company,
      phoneRaw: data.company.phoneDisplay.replace(/\D/g, ''),
      socials: data.company.socials.filter(visible)
    },
    hero: { ...data.hero, stories },
    corePillars,
    impact,
    values: data.values.filter(visible),
    services,
    serviceCount: countWords[services.length] ?? services.length,
    podcast,
    clients
  };
}

module.exports = prepareSite;
