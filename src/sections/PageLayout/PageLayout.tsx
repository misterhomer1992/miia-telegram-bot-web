import type { ReactNode } from "react";
import { ArtSprite } from "~/components/ArtSprite/ArtSprite";
import { Jar } from "~/components/Jar/Jar";
import { Footer } from "~/sections/Footer/Footer";
import { Nav } from "~/sections/Nav/Nav";
import { cx } from "~/lib/cx";
import styles from "./PageLayout.module.css";

/** The one object out of the room that each page carries. */
const PROPS = {
  keys: (
    <svg className={cx(styles, "prop prop-keys")} viewBox="0 0 150 172" aria-hidden="true">
      <use href="#art-keys" />
    </svg>
  ),
  book: (
    <svg className={cx(styles, "prop prop-book")} viewBox="87 634 175 66" aria-hidden="true">
      <use href="#art-book" x="87" y="630" width="175" height="72" />
    </svg>
  ),
  // The credit pack's jar.
  jar: (
    <div className={cx(styles, "prop prop-jar")}>
      <Jar credits={1_500_000} />
    </div>
  ),
  dog: (
    <svg className={styles.prop} viewBox="727 506 186 223" aria-hidden="true">
      <use href="#art-dog" x="727" y="506" width="186" height="230" />
    </svg>
  ),
  parrot: (
    <svg className={styles.prop} viewBox="378 508 112 178" aria-hidden="true">
      <use href="#art-parrot" x="378" y="508" width="112" height="178" />
    </svg>
  ),
};

type Props = {
  title: string;
  lede: string;
  updated?: string;
  prop: keyof typeof PROPS;
  children: ReactNode;
};

export function PageLayout({ title, lede, updated, prop, children }: Props) {
  return (
    <>
      <ArtSprite />
      <Nav />
      <main id="content">
        <header className={cx(styles, "top wallpaper")}>
          <div className={cx(styles, updated ? "wrap top-in" : "wrap top-in bare")}>
            <div className={styles["top-text"]}>
              <h1>{title}</h1>
              <p className="lede">{lede}</p>
            </div>
            {updated ? <p className={styles.updated}>{updated}</p> : null}
            {PROPS[prop]}
          </div>
        </header>
        <div className={styles.doc}>{children}</div>
      </main>
      <Footer />
    </>
  );
}
