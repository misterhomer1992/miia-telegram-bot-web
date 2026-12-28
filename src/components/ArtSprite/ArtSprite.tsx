import sprite from "~/art/sprite.svg?raw";

/** The shared symbols and the jars' pattern. Once per page; never `display: none`. */
export function ArtSprite() {
  return <div dangerouslySetInnerHTML={{ __html: sprite }} />;
}
