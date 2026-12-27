import pie from "~/art/pie.svg?raw";
import { You } from "~/components/You";
import { useT } from "~/i18n/useT";
import { cx } from "~/lib/cx";
import styles from "./Spread.module.css";

// The pie's colours, in the order of the table's rows.
const COLOURS = ["#4e79a7", "#59a14f", "#edc948"];

export function Spread() {
  const { t } = useT();
  const lyrics = t("song.lyrics", { returnObjects: true });
  const columns = t("pdf.columns", { returnObjects: true });
  const rows = t("pdf.rows", { returnObjects: true });
  const total = t("pdf.total", { returnObjects: true });

  return (
    <div className={styles.spread}>
      <section className={cx(styles, "leaf leaf-song")} aria-labelledby="song-title">
        <div className={styles["leaf-in"]}>
          <h2 id="song-title">{t("song.title")}</h2>
          <p>{t("song.body")}</p>
          <You>{t("song.ask")}</You>
          <div className={styles.track}>
            <span className={styles.play} aria-hidden="true">
              <svg width="24" height="26" viewBox="0 0 24 26" fill="#fff">
                <path d="M4 2.6a2 2 0 0 1 3-1.7l15 10.4a2 2 0 0 1 0 3.4L7 25.1a2 2 0 0 1-3-1.7Z" />
              </svg>
            </span>
            <p>
              <b>{t("song.track")}</b>
              <span>{t("song.performer")}</span>
            </p>
          </div>
          <div className={styles.lyrics}>
            <p>{t("song.lyricsHeader")}</p>
            <blockquote>
              {lyrics.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </blockquote>
          </div>
          <You className={styles.second}>{t("song.change")}</You>
          <p className={styles.after}>{t("song.changeNote")}</p>
          <p className="cost">{t("song.cost")}</p>
        </div>
        <svg className={styles["stand-art"]} viewBox="488 478 172 206" aria-hidden="true">
          <use href="#art-gramophone" x="488" y="478" width="172" height="208" />
        </svg>
      </section>
      <section className={cx(styles, "leaf leaf-pdf")} aria-labelledby="pdf-title">
        <div className={styles["leaf-in"]}>
          <h2 id="pdf-title">{t("pdf.title")}</h2>
          <p>{t("pdf.body")}</p>
          <You>{t("pdf.ask")}</You>
          <figure className={styles.sheet} aria-label={t("pdf.alt")}>
            <h3>{t("pdf.sheetTitle")}</h3>
            <div dangerouslySetInnerHTML={{ __html: pie }} />
            <table>
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([item, amount, share], i) => (
                  <tr key={item}>
                    <th scope="row">
                      <i style={{ background: COLOURS[i] }} />
                      <span>{item}</span>
                    </th>
                    <td>{amount}</td>
                    <td>{share}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  {total.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              </tfoot>
            </table>
            <p className={styles.page} aria-hidden="true">
              1 / 1
            </p>
          </figure>
          <p className={styles.filename}>
            <span aria-hidden="true">📄</span>
            <span>{t("pdf.file")}</span>
          </p>
          <p className="cost">{t("pdf.cost")}</p>
        </div>
      </section>
    </div>
  );
}
