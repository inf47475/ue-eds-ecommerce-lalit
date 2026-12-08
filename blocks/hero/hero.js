export default function decorate(block) {
  const children = [...block.children];
  const content = children.find((child) => child.querySelector('h1'));
  if (!content) return;

  const title = content.querySelector('h1');
  const inlineEyebrow = [...content.querySelectorAll('p')].find(
    (paragraph) => paragraph.compareDocumentPosition(title) === Node.DOCUMENT_POSITION_FOLLOWING,
  );
  const contentIndex = children.indexOf(content);
  const eyebrowWrapper = children.slice(1, contentIndex)
    .find((child) => child.querySelector('p'));
  const eyebrow = inlineEyebrow || eyebrowWrapper?.querySelector('p');

  content.classList.add('hero-content');
  if (eyebrow) {
    eyebrow.classList.add('hero-eyebrow');
    const wrapper = children.find((child) => child.contains(eyebrow));
    if (wrapper && wrapper !== content) {
      wrapper.classList.add('hero-eyebrow-container');
      block.classList.add('has-eyebrow');
    }
  }

  children.slice(contentIndex + 1).forEach((cta, index) => {
    cta.classList.add('hero-cta', index === 0 ? 'hero-cta-primary' : 'hero-cta-secondary');
  });
}
