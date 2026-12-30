import { Fragment, type ReactNode } from "react";
import { BOOKING_TEXTS } from "@/content/booking-texts";

type Vars = Record<string, string | number>;

/** The text at a dotted path, with {names} filled in; { one, other } texts choose by `count`. */
export function t(key: string, vars: Vars = {}): string {
  let v: unknown = key.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], BOOKING_TEXTS);
  if (v && typeof v === "object") v = (v as Record<string, string>)[vars.count === 1 ? "one" : "other"];
  if (typeof v !== "string") return key;
  return v.replace(/\{(\w+)\}/g, (all, name: string) => (name in vars ? String(vars[name]) : all));
}
export const LANG = "en";
/** Country names are the site's own English ones. */
export const regionName = (_lang: string, _iso: string, name: string) => name;

/** Turns <tag>text</tag> and <tag/> into elements. */
export function rich(text: string, tags: Record<string, (chunk: ReactNode) => ReactNode>): ReactNode {
  return text.split(/(<\w+>[^<]*<\/\w+>|<\w+\/>)/).map((piece, i) => {
    const m = /^<(\w+)(?:\/>|>([^<]*)<)/.exec(piece);
    return <Fragment key={i}>{m && tags[m[1]] ? tags[m[1]](m[2] ?? "") : piece}</Fragment>;
  });
}
/** Puts elements in place of {names}. */
export function fill(text: string, parts: Record<string, ReactNode>): ReactNode {
  return text.split(/(\{\w+\})/).map((piece, i) => <Fragment key={i}>{parts[piece.slice(1, -1)] ?? piece}</Fragment>);
}
