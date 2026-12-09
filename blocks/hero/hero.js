export default function decorate(block) {
  let children = [...block.children];
  let content = children.find((child) => child.querySelector('h1'));
  if (!content) {
    const description = children.find((child) => child.querySelector('h3'));
    const descriptionIndex = children.indexOf(description);
    const titleWrapper = children[descriptionIndex - 1];
    if (description && titleWrapper && !titleWrapper.querySelector('picture, img')
      && titleWrapper.textContent.trim()) {
      const title = document.createElement('h1');
      title.textContent = titleWrapper.textContent.trim();
      const descriptionContent = description.firstElementChild || description;
      descriptionContent.insertBefore(title, descriptionContent.firstChild);
      titleWrapper.remove();
      content = description;
      children = [...block.children];
    }
  }
  if (!content) return;

  const title = content.querySelector('h1');
  const inlineEyebrow = [...content.querySelectorAll('p')].find(
    (paragraph) => paragraph.compareDocumentPosition(title) === Node.DOCUMENT_POSITION_FOLLOWING,
  );
  const contentIndex = children.indexOf(content);
  const eyebrowWrapper = children.slice(1, contentIndex)
    .find((child) => child.querySelector('p') || child.textContent.trim());
  let eyebrow = inlineEyebrow || eyebrowWrapper?.querySelector('p');
  if (!eyebrow && eyebrowWrapper) {
    eyebrow = document.createElement('p');
    eyebrow.textContent = eyebrowWrapper.textContent.trim();
    eyebrowWrapper.replaceChildren(eyebrow);
  }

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
    const ctaContent = cta.firstElementChild;
    if (ctaContent && !ctaContent.querySelector('p, a') && ctaContent.textContent.trim()) {
      const label = document.createElement('p');
      label.textContent = ctaContent.textContent.trim();
      ctaContent.replaceChildren(label);
    }
  });
}
