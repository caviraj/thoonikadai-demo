/**
 * Store identity + contact. Everything on the page that a shop owner would
 * change lives in this one file.
 */

export const site = {
  name: 'Vastraa',
  fullName: 'Vastraa Thoonikadai',
  tagline: 'Handloom sarees & cotton dhotis, measured by the thooni.',
  since: 1978,
  whatsapp: '919000000000',
  phone: '+91 90000 00000',
  email: 'hello@vastraa.in',
  address: '12 Loom Street, T. Nagar, Chennai 600017',
  hours: [
    {days: 'Monday – Saturday', time: '10:00 AM – 9:00 PM'},
    {days: 'Sunday', time: '10:00 AM – 2:00 PM'},
    {days: 'Aadi & Deepavali season', time: 'Open all days, 8:00 AM – 10:00 PM'},
  ],
  socials: [
    {label: 'Instagram', href: 'https://instagram.com/vastraa', handle: '@vastraa'},
    {label: 'Facebook', href: 'https://facebook.com/vastraa', handle: '/vastraa'},
    {label: 'YouTube', href: 'https://youtube.com/@vastraa', handle: '@vastraa'},
    {label: 'WhatsApp Channel', href: 'https://whatsapp.com/channel/vastraa', handle: '@vastraa'},
  ],
} as const;

/** Build a WhatsApp deep link with a prefilled enquiry. */
export function waLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const budgetTiers = [
  {
    band: 'Everyday',
    range: 'Under ₹500',
    lead: 'Cotton sarees, towels and blouse bits sold by the metre.',
    items: ['Cotton sarees from ₹320', 'Blouse bits ₹60 / metre', 'Angavastram ₹180', 'School uniforms by measure'],
  },
  {
    band: 'Family regular',
    range: '₹500 – ₹1,499',
    lead: 'The counter most families shop at — dhotis, soft cotton, daily wear.',
    items: ['8×4 double dhoti ₹780', 'Sungudi cotton saree ₹1,450', 'Kids cotton sets from ₹540', 'Linen shirts from ₹1,290'],
  },
  {
    band: 'Occasion',
    range: '₹1,500 – ₹4,999',
    lead: 'Function wear: soft silk, Chanderi, embroidery, jari borders.',
    items: ['Soft silk sarees from ₹4,600', 'Chanderi saree ₹3,200', 'Jari border dhoti ₹2,150', 'Embroidered kurta sets'],
  },
  {
    band: 'Wedding & bulk',
    range: '₹5,000 and above',
    lead: 'Bridal Kanchipuram, pure-zari, and whole-family wedding orders.',
    items: ['Kanchipuram pure silk from ₹18,500', 'Bridal red with real zari', 'Groom dhoti + angavastram set', 'Bulk orders for 10+ pieces'],
  },
] as const;

export const testimonials = [
  {
    quote:
      'We bought my daughter\u2019s wedding saree and nine dhotis for the men in one visit. They measured everything, wrote it in a notebook, and the fit was right the first time.',
    name: 'Lakshmi Narayanan',
    detail: 'Mylapore · wedding order, 2025',
  },
  {
    quote:
      'My father has bought his 8×4 dhotis from this counter for thirty years. Same weave, same weight, and the price still comes by the thooni.',
    name: 'R. Karthik',
    detail: 'T. Nagar · regular since 1994',
  },
  {
    quote:
      'I came in for one cotton saree for college and left with three. Nothing pushes you, and they tell you honestly which one will fade.',
    name: 'Divya Selvam',
    detail: 'Adyar · first purchase',
  },
  {
    quote:
      'Their linen shirts are the only ones my husband wears in Chennai heat. We order on WhatsApp now and they keep it ready at the counter.',
    name: 'Anitha Prakash',
    detail: 'Besant Nagar · WhatsApp regular',
  },
] as const;
