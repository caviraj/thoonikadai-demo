import {HStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';

const items = [
  'Sarees & cotton dhotis by the thooni',
  'Wholesale rates, retail welcome',
  'Loom-direct since 1978',
  'Free blouse stitching above ₹2,500',
  'WhatsApp orders kept ready at the counter',
];

/**
 * Infinite fabric-labelled ticker. Duplicated once so the loop is seamless,
 * and paused on hover so the text stays readable.
 */
export function Ticker() {
  const run = (
    <HStack gap={3} className="marquee-run">
      {items.map((item) => (
        <span key={item}>
          <Text type="supporting" color="inherit" size="2xs">
            {item}
          </Text>
        </span>
      ))}
      <i aria-hidden="true" />
    </HStack>
  );

  return (
    <div className="marquee" role="region" aria-label="Shop highlights">
      <div className="marquee-track">
        {run}
        {run}
      </div>
    </div>
  );
}
