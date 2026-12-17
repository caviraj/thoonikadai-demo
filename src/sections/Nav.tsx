import {useEffect, useState} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {site, waLink} from '../data/site';

const links = [
  {label: 'Sarees & Dhotis', href: '#collections'},
  {label: 'Our Loom', href: '#loom'},
  {label: 'Fabrics', href: '#materials'},
  {label: 'Visit', href: '#visit'},
];

/** Sticky nav that goes from transparent over the hero to a glass bar. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <HStack
        hAlign="between"
        vAlign="center"
        gap={4}
        paddingInline={4}
        paddingBlock={2}
        style={{maxWidth: 1360, marginInline: 'auto'}}
      >
        <a href="#top" style={{textDecoration: 'none'}}>
          <HStack gap={1.5} vAlign="center">
            <span className="nav-wordmark">
              Vastraa<em>.</em>
            </span>
            <VStack gap={0}>
              <span className="nav-sub">Thoonikadai</span>
              <span className="nav-sub">Since 1978</span>
            </VStack>
          </HStack>
        </a>

        <HStack gap={4} vAlign="center" className="nav-links">
          {links.map((link) => (
            <a key={link.href} className="stitch-link" href={link.href}>
              {link.label}
            </a>
          ))}
        </HStack>

        <HStack gap={2} vAlign="center">
          <Text
            type="supporting"
            size="2xs"
            color="secondary"
            className="nav-phone"
          >
            {site.phone}
          </Text>
          <Button
            label="WhatsApp"
            size="sm"
            variant="primary"
            href={waLink('Hi Vastraa, I would like to know today’s rates.')}
            target="_blank"
          />
        </HStack>
      </HStack>
    </header>
  );
}
