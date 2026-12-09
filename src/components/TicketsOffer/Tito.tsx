import { TicketsOfferProps } from ".";
import { useTitoWidget } from "./useTitoWidget";

export function titoEventCode(code: string) {
  return code.includes("/") ? code : `halfstack/${code}`;
}

export function titoUrl(code: string) {
  return `https://ti.to/${titoEventCode(code)}`;
}

export function Tito({ code }: Pick<TicketsOfferProps, "code">) {
  const tito = useTitoWidget(titoEventCode(code));
  return <>{tito}</>;
}
