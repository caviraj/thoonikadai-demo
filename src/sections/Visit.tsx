import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {MotionVStack, riseIn} from '../motion/motionAstryx';
import {ThreadDivider} from '../components/ThreadDivider';
import {photo} from '../data/products';
import {site, waLink} from '../data/site';

const STORE = photo('photo-1640767760729-7bfb6ce43ad4', 1200);
const mapsQuery = encodeURIComponent(`${site.fullName}, ${site.address}`);

/** Visit block: everything a person needs to actually walk in. */
export function Visit() {
  return (
    <Section id="visit" variant="transparent" paddingBlock={8} paddingInline={4}>
      <VStack gap={6} style={{maxWidth: 1320, marginInline: 'auto'}}>
        <MotionVStack gap={3} {...riseIn}>
          <Text type="supporting" size="2xs" className="split-eyebrow">
            Visit · T. Nagar, Chennai
          </Text>
          <Heading level={2} type="display-2" style={{maxWidth: '20ch'}}>
            Come to the counter. Bring the family.
          </Heading>
          <div style={{maxWidth: 340}}>
            <ThreadDivider />
          </div>
        </MotionVStack>

        <div className="split">
          <VStack gap={4}>
            <VStack gap={1}>
              <Text type="label" as="span" className="split-eyebrow">
                The shop
              </Text>
              <Text as="p" type="large" style={{maxWidth: '26ch'}}>
                {site.address}
              </Text>
              <Text as="p" type="supporting" color="secondary">
                Two minutes from Panagal Park. Meter parking on Loom Street.
              </Text>
            </VStack>

            <VStack gap={1.5}>
              <Text type="label" as="span" className="split-eyebrow">
                Counter hours
              </Text>
              {site.hours.map((row) => (
                <HStack key={row.days} hAlign="between" vAlign="start" gap={4} className="spec-row">
                  <span className="hours-days">{row.days}</span>
                  <span className="hours-time">{row.time}</span>
                </HStack>
              ))}
            </VStack>

            <HStack gap={2} style={{flexWrap: 'wrap'}}>
              <Button
                label="WhatsApp us"
                variant="primary"
                href={waLink(
                  'Hi Vastraa, I plan to visit the shop. Is the saree counter open today?',
                )}
                target="_blank"
              />
              <Button
                label="Get directions"
                variant="secondary"
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
              />
              <Button label="Call" variant="ghost" href={`tel:${site.phone.replace(/\s/g, '')}`} />
            </HStack>

            <VStack gap={1}>
              <Text type="label" as="span" className="split-eyebrow">
                Write to us
              </Text>
              <a className="stitch-link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <Text type="supporting" size="xsm" color="secondary">
                Bulk and wedding enquiries: reply within one working day.
              </Text>
            </VStack>
          </VStack>

          <div
            style={{
              position: 'relative',
              borderRadius: 'var(--radius-container)',
              overflow: 'hidden',
              minHeight: '24rem',
              border: '1px solid var(--color-border)',
            }}
          >
            <img
              src={STORE}
              alt="Bolts of handloom cloth stacked on the shelves of the shop"
              loading="lazy"
              style={{width: '100%', height: '100%', objectFit: 'cover'}}
            />
            <div
              style={{
                position: 'absolute',
                inset: 'auto 0 0 0',
                padding: '1rem 1.1rem',
                background:
                  'linear-gradient(to top, color-mix(in srgb, var(--brand-ink) 88%, transparent), transparent)',
                color: 'var(--brand-ivory)',
                fontSize: '0.72rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              Inside the shop · saree counter, first floor
            </div>
          </div>
        </div>
      </VStack>
    </Section>
  );
}
