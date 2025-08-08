import React from 'react';

const footerData = [
  {
    title: 'Services',
    links: [
      { text: 'Branding', href: '/branding' },
      { text: 'Design', href: '/design' },
      { text: 'Marketing', href: '/marketing' },
      { text: 'Advertisement', href: '/advertisement' },
    ],
  },
  {
    title: 'Company',
    links: [
      { text: 'About us', href: '/about' },
      { text: 'Contact', href: '/contact' },
      { text: 'Jobs', href: '/jobs' },
      { text: 'Press kit', href: '/press' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { text: 'Terms of use', href: '/terms' },
      { text: 'Privacy policy', href: '/privacy' },
      { text: 'Cookie policy', href: '/cookies' },
    ],
  },
];

function Footer({ footerLinks }) {

  footerLinks ??= footerData

  return (
    <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
      {footerLinks.map((section, index) => (
        <nav key={index}>
          <h6 className="footer-title">{section.title}</h6>
          {section.links.map((link, linkIndex) => (
            <a key={linkIndex} className="link link-hover" href={link.href}>
              {link.text}
            </a>
          ))}
        </nav>
      ))}
      <div className="mt-4 sm:mt-0 sm:ml-auto">
        <p>VDart One © {new Date().getFullYear()}</p>
        <img src="/one.svg" className="logo" alt="VDart One" />
      </div>
    </footer>
  );
}

export default Footer;