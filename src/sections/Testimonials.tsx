import {VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Carousel} from '@astryxdesign/core/Carousel';
import {Card} from '@astryxdesign/core/Card';
import {MotionVStack, riseIn} from '../motion/motionAstryx';
import {testimonials} from '../data/site';

/** Four families, in their own words. Astryx Carousel handles the scroller. */
export function Testimonials() {
  return (
    <Section variant="transparent" paddingBlock={8} paddingInline={4}>
      <VStack gap={6} style={{maxWidth: 1320, marginInline: 'auto'}}>
        <MotionVStack gap={3} {...riseIn}>
          <Text type="supporting" size="2xs" className="split-eyebrow">
            From the bill book · four families
          </Text>
          <Heading level={2} type="display-2" style={{maxWidth: '20ch'}}>
            Same families, next generation.
          </Heading>
        </MotionVStack>

        <Carousel
          label="Customer testimonials"
          gap={3}
          hasSnap
          hasButtons
          hasEdgeFade
        >
          {testimonials.map((t) => (
            <Card key={t.name} padding={0} style={{width: 360, flex: 'none'}}>
              <div className="quote-card">
                <Text as="p" type="body" className="quote-text">
                  {t.quote}
                </Text>
                <VStack gap={0}>
                  <Text type="label" as="span">
                    {t.name}
                  </Text>
                  <span className="quote-who">{t.detail}</span>
                </VStack>
              </div>
            </Card>
          ))}
        </Carousel>
      </VStack>
    </Section>
  );
}
