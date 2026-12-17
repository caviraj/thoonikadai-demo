import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Text} from '@astryxdesign/core/Text';
import {site, waLink} from '../data/site';

const shopLinks = [
  {label: 'Sarees & Dhotis', href: '#collections'},
  {label: 'The wall', href: '#wall'},
  {label: 'Fabrics', href: '#materials'},
  {label: 'Our loom', href: '#loom'},
];

/** Footer: the same contact details as the visit block, in the dark. */
export function Footer() {
  return (
    <Section variant="transparent" padding={0} className="footer">
      <Section variant="transparent" paddingBlock={8} paddingInline={4}>
        <VStack gap={6} style={{maxWidth: 1320, marginInline: 'auto'}}>
          <HStack hAlign="between" vAlign="start" gap={6} style={{flexWrap: 'wrap'}}>
            <VStack gap={2} style={{maxWidth: '26rem'}}>
              <span className="footer-word">
                Vastraa
                <br />
                Thoonikadai
              </span>
              <Text
                as="p"
                type="supporting"
                style={{
                  color: 'color-mix(in srgb, var(--brand-ivory) 62%, transparent)',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  fontSize: '0.64rem',
                }}
              >
                Est. 1978 · T. Nagar, Chennai · Sarees & cotton dhotis by the
                thooni
              </Text>
            </VStack>

            <VStack gap={1.5}>
              <span className="footer-head">Shop</span>
              {shopLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </VStack>

            <VStack gap={1.5}>
              <span className="footer-head">Contact</span>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
              <a href={waLink('Hi Vastraa, I have a question.')} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
                target="_blank"
                rel="noreferrer"
              >
                Find the shop
              </a>
            </VStack>

            <VStack gap={1.5}>
              <span className="footer-head">Follow</span>
              {site.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                  {social.label} · {social.handle}
                </a>
              ))}
            </VStack>
          </HStack>

          <HStack
            hAlign="between"
            gap={3}
            className="footer-bar"
            style={{
              borderTop: '1px solid color-mix(in srgb, var(--brand-ivory) 16%, transparent)',
              paddingTop: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <Text
              type="supporting"
              size="2xs"
              style={{color: 'color-mix(in srgb, var(--brand-ivory) 50%, transparent)'}}
            >
              © {new Date().getFullYear()} {site.fullName}. Sample site — replace
              the contact details, prices and photographs before going live.
            </Text>
            <Text
              type="supporting"
              size="2xs"
              style={{color: 'color-mix(in srgb, var(--brand-ivory) 50%, transparent)'}}
            >
              Wholesale & retail · GST billed · Prices change with the season
            </Text>
          </HStack>
        </VStack>
      </Section>
    </Section>
  );
}
