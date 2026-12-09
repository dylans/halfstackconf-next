import { BodyArea } from "../BodyArea";
import { Columns } from "../Columns";
import { Text } from "../Text";
import styles from "./index.module.css";
import { Tito, titoUrl } from "./Tito";

export interface TicketsOfferProps {
  code: string;
  description?: string[];
  onSale: boolean;
}

const defaultDescription = [
  "Tickets are offered at early bird, standard, and late bird rates based on availability, as well as tickets for teams. Tickets sell out in advance so please reserve your space early.",
  "Tickets include conference attendance, lunch, dinner, snacks, refreshments, afterparty JavaScript pub quiz, swag, and a full day of JavaScript fun.",
];

export function TicketsOffer({
  code,
  description = defaultDescription,
  onSale,
}: TicketsOfferProps) {
  return (
    <BodyArea>
      <Columns className={styles.ticketsOffer}>
        <div className={styles.left}>
          {description.map((paragraph) => (
            <Text as="p" className={styles.p} key={paragraph}>
              {paragraph}
            </Text>
          ))}
          {onSale && (
            <Text as="p" className={styles.p}>
              If the ticket form doesn&apos;t load,{" "}
              <a href={titoUrl(code)}>book directly on Tito</a>.
            </Text>
          )}
          <Text as="p" className={styles.p}>
            We offer a generous refund and transfer policy (30 days full refund
            less any non-refundable credit card processing fees, or transfer
            until the day before the event).
          </Text>
          <Text as="p" className={styles.p}>
            Tickets are now also available as a{" "}
            <a href="https://patreon.com/HalfStackEvents">
              monthly membership option
            </a>
            .
          </Text>
        </div>
        <Tito code={code} />
      </Columns>
    </BodyArea>
  );
}
