import Image, { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { shot } from "../../lib/shoot";

/** The widest screen that still counts as a phone; the same number as the stylesheet's breakpoint. */
export const PHONE = "(max-width: 820px)";

type Props = { id: string; tall?: string; sizes: string; quality?: number; lead?: boolean; decorative?: boolean; style?: CSSProperties };

/**
 * One photograph filling its box. Give it a second, portrait photograph as `tall` and phones get that one
 * instead: the shoot has a landscape and a portrait frame of most rooms.
 */
export default function Photo({ id, tall, sizes, quality = 80, lead, decorative, style }: Props) {
  const wide = shot(id);
  const alt = decorative ? "" : wide.alt;
  if (!tall || tall === id) {
    return <Image src={wide.src} alt={alt} fill sizes={sizes} quality={quality} preload={lead} style={style} />;
  }
  const common = { alt, fill: true, sizes, quality, style, loading: lead ? ("eager" as const) : undefined };
  const { props: phone } = getImageProps({ ...common, src: shot(tall).src });
  const { props: rest } = getImageProps({ ...common, src: wide.src });
  return (
    <picture>
      <source media={PHONE} srcSet={phone.srcSet} sizes={sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...rest} fetchPriority={lead ? "high" : undefined} />
    </picture>
  );
}
