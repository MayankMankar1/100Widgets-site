import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { WidgetGallery } from "@/components/WidgetGallery";
import { Customize } from "@/components/Customize";
import { allWidgets, categories, prefixIds, wallpaperCount, widget } from "@/lib/catalog";

/** The widget the Customize section demonstrates, and its accent (the colour the swatches shift). */
const DEMO_ID = "42-battery";
const DEMO_ACCENT = "#39E58C";

export default function Home() {
  const live = allWidgets();
  // Keyframes once for the page; markup goes to the cards.
  const css = live.map((w) => w.css).join("\n");
  const widgets = live.map(({ css: _css, ...w }) => w);

  const d = widget(DEMO_ID);
  const demo = {
    title: d.title,
    width: d.width,
    height: d.height,
    accent: DEMO_ACCENT,
    phoneMarkup: prefixIds(d.markup, "phone-"),
    stageMarkup: prefixIds(d.markup, "stage-"),
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Nav />
      <main>
        <Hero widgets={widgets.length} wallpapers={wallpaperCount()} />
        <WidgetGallery widgets={widgets} categories={categories()} />
        <Customize demo={demo} />
      </main>
      <Footer />
    </>
  );
}
