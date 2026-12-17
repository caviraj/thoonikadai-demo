import {Dialog} from '@astryxdesign/core/Dialog';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Divider} from '@astryxdesign/core/Divider';
import {waLink} from '../data/site';
import type {Product} from '../data/products';

const inr = (n: number) => `\u20B9${n.toLocaleString('en-IN')}`;

type Props = {
  product: Product | null;
  onClose: () => void;
};

/** Quick view: photograph, the cloth's specification, and a prefilled enquiry. */
export function ProductDialog({product, onClose}: Props) {
  const name = product?.name ?? '';

  return (
    <Dialog
      isOpen={product !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      width={880}
    >
      {product ? (
        <VStack gap={4}>
          <div className="split" style={{alignItems: 'stretch'}}>
            <img
              className="dialog-photo"
              src={product.image}
              alt={product.name}
            />
            <VStack gap={3}>
              <VStack gap={1}>
                <Text type="supporting" size="2xs" color="secondary">
                  {product.style} · {product.audience}
                </Text>
                <Heading level={2} type="display-3">
                  {product.name}
                </Heading>
                <Text type="body" color="secondary">
                  {product.blurb}
                </Text>
              </VStack>

              <Divider />

              <dl style={{margin: 0}}>
                <div className="spec-row">
                  <dt>Material</dt>
                  <dd>{product.material}</dd>
                </div>
                <div className="spec-row">
                  <dt>Weave</dt>
                  <dd>{product.weave}</dd>
                </div>
                <div className="spec-row">
                  <dt>Count / size</dt>
                  <dd>{product.count}</dd>
                </div>
                <div className="spec-row">
                  <dt>Colours in stock</dt>
                  <dd>{product.colours.join(', ')}</dd>
                </div>
                <div className="spec-row">
                  <dt>Care</dt>
                  <dd>{product.care}</dd>
                </div>
                <div className="spec-row" style={{borderBottom: 'none'}}>
                  <dt>Counter price</dt>
                  <dd style={{color: 'var(--brand-madder)', fontWeight: 600}}>
                    {inr(product.price)}
                  </dd>
                </div>
              </dl>
            </VStack>
          </div>

          <HStack gap={2} vAlign="center">
            <Button
              label="Enquire on WhatsApp"
              variant="primary"
              href={waLink(
                `Hi Vastraa, I saw the ${name} on your website. Could you share the available colours, sizes and the wholesale rate?`,
              )}
              target="_blank"
            />
            <Button
              label="Call the counter"
              variant="secondary"
              href="tel:+919000000000"
            />
            <Button label="Close" variant="ghost" onClick={onClose} />
          </HStack>
        </VStack>
      ) : null}
    </Dialog>
  );
}
