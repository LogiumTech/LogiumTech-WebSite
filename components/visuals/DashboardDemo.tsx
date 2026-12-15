import { getT } from "@/lib/i18n";
import { DashboardDemoView, type DemoText } from "./DashboardDemoView";

/** Demo do painel de pedidos. Busca os textos no servidor; a animação é cliente. */
export async function DashboardDemo() {
  const t = await getT("common.demo");
  const text: DemoText = {
    caption: t("caption"),
    panel: t("panel"),
    menu: t.raw<string[]>("menu"),
    title: t("title"),
    newOrder: t("newOrder"),
    kpis: t.raw<string[]>("kpis"),
    status: t.raw<DemoText["status"]>("status"),
    toast: t("toast"),
    toastDetail: t("toastDetail"),
    rows: t.raw<DemoText["rows"]>("rows"),
    incoming: t.raw<DemoText["incoming"]>("incoming"),
    week: t("week"),
    days: t.raw<string[]>("days"),
  };
  return <DashboardDemoView text={text} />;
}
