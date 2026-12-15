import { getT } from "@/lib/i18n";
import { DashboardMockupView, type MockupText } from "./DashboardMockupView";

/** Painel de exemplo (barbearia). Busca os textos no servidor; a parte animada é cliente. */
export async function DashboardMockup() {
  const t = await getT("common.mockup");
  const text: MockupText = {
    caption: t("caption"),
    panel: t("panel"),
    menu: t.raw<string[]>("menu"),
    today: t("today"),
    newBooking: t("newBooking"),
    rows: t.raw<MockupText["rows"]>("rows"),
    costs: t("costs"),
    bars: t.raw<string[]>("bars"),
  };
  return <DashboardMockupView text={text} />;
}
