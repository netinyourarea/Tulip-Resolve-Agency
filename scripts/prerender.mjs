import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const pages = {
  '/': {
    title: 'Shopwise — Clearer next steps for shopping concerns',
    description: 'Independent online shopping information and assistance for orders, returns, payments, delivery and account concerns.',
    content: `<main><section><p>YOUR INDEPENDENT ONLINE SHOPPING ASSISTANCE RESOURCE</p><h1>Shopping Issues? Get the Guidance You Need.</h1><p>Online shopping doesn’t always go as planned. Find helpful information about orders, returns, billing concerns, delivery, accounts and next steps.</p><nav><a href="#issues">Explore shopping help</a> <a href="#tools">Free shopping tools</a></nav></section><section id="issues"><h2>Find guidance for your shopping concerns</h2><p>Order not received · Returns and refunds · Payments and billing · Account and login · Delivery and tracking · Damaged or incorrect items</p></section><section id="tools"><h2>Helpful tools. Clearer next steps.</h2><p>Estimate a refund date from your inputs or prepare an editable customer service message. These tools do not access merchant systems or send messages.</p></section><p>Shopwise is an independent shopping assistance resource and is not automatically affiliated with or endorsed by individual retailers or marketplaces.</p></main>`
  },
  '/about': {
    title: 'About — Shopwise', description: 'Learn about Shopwise, an independent online shopping assistance resource.',
    content: `<main><h1>Shopping guidance, with a human point of view.</h1><p>Shopwise is an independent online shopping assistance resource. We make general information about common purchase-related concerns easier to find and understand.</p><h2>What we provide</h2><p>General guidance for orders, returns, refunds, payment questions, accounts, delivery tracking and item concerns, plus browser-based tools to estimate dates or prepare a message draft.</p><h2>A clear boundary</h2><p>We do not represent individual retailers or marketplaces and cannot access retailer accounts, orders, payments or seller records.</p><h2>Our approach</h2><p>We explain common situations in plain language and help shoppers organize questions and identify possible next steps. Guidance does not guarantee a particular outcome.</p></main>`
  },
  '/contact': {
    title: 'Contact — Shopwise', description: 'Contact information and guidance for reaching the relevant retailer or payment provider.',
    content: `<main><h1>Let’s find the right next step.</h1><p>For order-specific questions, contact the retailer or payment provider directly. Shopwise contact details should be added after verification by the business owner.</p><h2>Business contact details</h2><p>No support phone or email address is configured yet. A genuine monitored business contact must be added before launch.</p><h2>Contact form status</h2><p>No contact form is active because no verified submission backend is configured. This website will not claim to submit a message that cannot be delivered.</p></main>`
  },
  '/privacy': {
    title: 'Privacy Policy — Shopwise', description: 'Privacy information for the current Shopwise website and browser-based tools.',
    content: `<main><h1>Privacy policy</h1><p>This editable draft describes the current website implementation. Confirm it against actual business practices and hosting providers before launch.</p><h2>Information you enter</h2><p>The refund estimator and message builder process inputs in your browser. The message builder does not submit or transmit drafts.</p><h2>Contact and server data</h2><p>No contact-form backend, account system, analytics integration or database is currently configured. Hosting infrastructure may process routine technical request data; review provider policies and retention.</p><h2>Cookies and third parties</h2><p>No third-party analytics SDK was added to the application, and it does not connect to retailer or payment accounts. The hosting project analytics setting is enabled; confirm which visit data it collects, its processor and retention terms before launch.</p></main>`
  },
  '/terms': {
    title: 'Terms and Conditions — Shopwise', description: 'Terms for using Shopwise’s independent shopping guidance and browser-based tools.',
    content: `<main><h1>Terms and conditions</h1><p>These editable draft terms describe the intended use of this website. Have business-specific terms reviewed before publication.</p><h2>Use of the website</h2><p>Information is for general personal reference. Do not treat estimates or message drafts as verified statements about retailers or financial institutions.</p><h2>General information only</h2><p>Content may not reflect a specific retailer’s policy or purchase details. The estimator does not confirm a refund and the message builder does not send messages.</p><h2>No retailer access or affiliation</h2><p>Shopwise cannot access or modify retailer accounts, orders or payment systems, and is not automatically affiliated with or endorsed by any marketplace.</p></main>`
  },
  '/disclaimer': {
    title: 'Disclaimer — Shopwise', description: 'Important limitations and independence disclosures for Shopwise assistance resources.',
    content: `<main><h1>Important service disclaimer</h1><p>Shopwise is an independent online shopping assistance resource. Unless expressly verified and disclosed, this site is not affiliated with, endorsed by or operated by any retailer, marketplace, carrier, bank or payment provider.</p><h2>No direct account access</h2><p>We do not access external retailer accounts, orders, delivery systems or payment records and cannot cancel, change, refund or replace an order.</p><h2>No guaranteed outcome</h2><p>Information is general, not confirmation of order status or a promise of a refund, replacement or delivery resolution.</p><h2>Tools are estimates and drafts</h2><p>The refund-date tool estimates from your inputs and may not account for holidays, provider processing or seller policy. The message builder creates an editable draft and does not send it.</p></main>`
  }
};

for (const [route, page] of Object.entries(pages)) {
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${page.description}" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${page.title}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${page.description}" />`);
  html = html.replace('<div id="root"></div>', `<div id="root">${page.content}</div>`);
  const outputDir = path.join(dist, route.replace(/^\//, ''));
  if (route !== '/') fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(route === '/' ? dist : outputDir, 'index.html'), html);
}
