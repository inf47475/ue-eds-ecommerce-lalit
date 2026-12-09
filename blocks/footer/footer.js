import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const socialLinks = {
  'icon-instagram': { href: 'https://www.instagram.com/', label: 'Instagram' },
  'icon-facebook': { href: 'https://www.facebook.com/', label: 'Facebook' },
  'icon-twitter': { href: 'https://x.com/', label: 'X' },
};

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  const content = fragment.querySelector('.default-content-wrapper') || fragment;
  const items = [...content.children];
  const footerContent = document.createElement('div');
  footerContent.className = 'footer-content';

  const main = document.createElement('div');
  main.className = 'footer-main';
  const intro = document.createElement('div');
  intro.className = 'footer-intro';
  const columns = document.createElement('div');
  columns.className = 'footer-columns';
  const bottom = document.createElement('div');
  bottom.className = 'footer-bottom';
  const copyright = document.createElement('div');
  copyright.className = 'footer-copyright';
  const social = document.createElement('div');
  social.className = 'footer-social';

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    const icon = item.querySelector('.icon');
    if (icon) {
      const socialLink = Object.entries(socialLinks)
        .find(([iconClass]) => icon.classList.contains(iconClass));
      if (socialLink && !icon.closest('a')) {
        const [, { href, label }] = socialLink;
        const link = document.createElement('a');
        link.href = href;
        link.setAttribute('aria-label', label);
        icon.replaceWith(link);
        link.append(icon);
      }
      social.append(item);
    } else if (item.textContent.trim().toLowerCase().startsWith('copyright')) {
      copyright.append(item);
    } else if (item.matches('p') && item.querySelector('strong')) {
      const column = document.createElement('div');
      column.className = 'footer-column';
      column.append(item);
      if (items[i + 1] && items[i + 1].matches('ul')) {
        column.append(items[i + 1]);
        i += 1;
      }
      columns.append(column);
    } else {
      intro.append(item);
    }
  }

  main.append(intro, columns);
  bottom.append(copyright, social);
  footerContent.append(main, bottom);
  footer.append(footerContent);
  block.append(footer);
}
