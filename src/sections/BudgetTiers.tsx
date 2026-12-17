import {useRef} from 'react';
import {useInView} from 'motion/react';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Grid} from '@astryxdesign/core/Grid';
import {Button} from '@astryxdesign/core/Button';
import {
  MotionVStack,
  riseIn,
  weaveHidden,
  weaveShown,
  weaveTransition,
} from '../motion/motionAstryx';
import {budgetTiers, waLink} from '../data/site';

/** Four counters, four budgets. Cards unclip like cloth being unfolded. */
export function BudgetTiers() {
  // The grid is observable; the clipped cards inside it are not.
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, {once: true, margin: '0px 0px -12% 0px'});

  return (
    <Section variant="muted" paddingBlock={8} paddingInline={4}>
      <VStack gap={6} style={{maxWidth: 1320, marginInline: 'auto'}}>
        <MotionVStack gap={3} {...riseIn}>
          <Text type="supporting" size="2xs" className="split-eyebrow">
            By budget · no piece is above a family’s reach
          </Text>
          <HStack hAlign="between" vAlign="end" gap={4} style={{flexWrap: 'wrap'}}>
            <Heading level={2} type="display-2" style={{maxWidth: '20ch'}}>
              Priced the way a family actually shops.
            </Heading>
            <Text as="p" type="body" color="secondary" style={{maxWidth: '32ch'}}>
              Four shelves, from a ₹320 cotton saree to a bridal Kanchipuram.
              Ask at the counter and we will tell you which one fades first.
            </Text>
          </HStack>
        </MotionVStack>

        <div ref={gridRef}>
          <Grid columns={{minWidth: 260, max: 4}} gap={4}>
            {budgetTiers.map((tier, i) => (
              <MotionVStack
                key={tier.band}
                gap={3}
                initial={weaveHidden}
                animate={gridInView ? weaveShown : weaveHidden}
                transition={weaveTransition(i * 0.09)}
                style={{
                  background: 'var(--color-background-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-container)',
                  padding: 'clamp(1.1rem, 2.4vw, 1.6rem)',
                  height: '100%',
                  justifyContent: 'space-between',
                }}
              >
              <VStack gap={2}>
                <HStack hAlign="between" vAlign="center">
                  <Text type="supporting" size="2xs" className="split-eyebrow">
                    {tier.band}
                  </Text>
                  <Text
                    type="supporting"
                    size="2xs"
                    style={{color: 'var(--brand-brass)', letterSpacing: '0.2em'}}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </Text>
                </HStack>

                <Heading level={3} style={{fontSize: 'clamp(1.5rem, 2.6vw, 2rem)'}}>
                  {tier.range}
                </Heading>
                <Text as="p" type="supporting" color="secondary">
                  {tier.lead}
                </Text>

                <VStack gap={1} style={{marginTop: '0.4rem'}}>
                  {tier.items.map((item) => (
                    <HStack key={item} gap={1.5} vAlign="start">
                      <span className="tier-dash" aria-hidden="true" />
                      <Text type="supporting" size="xsm">
                        {item}
                      </Text>
                    </HStack>
                  ))}
                </VStack>
              </VStack>

              <Button
                label="Ask about this shelf"
                variant="ghost"
                size="sm"
                href={waLink(
                  `Hi Vastraa, I am looking at the ${tier.range} shelf. What is available today?`,
                )}
                target="_blank"
              />
            </MotionVStack>
          ))}
          </Grid>
        </div>
      </VStack>
    </Section>
  );
}
