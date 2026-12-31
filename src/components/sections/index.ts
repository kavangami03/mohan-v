import { Closing, Family, Host, Venues } from "./closing";
import { Letter } from "./letter";
import { Programme } from "./programme";

/** Everything below the hero, in page order. Loaded as its own chunk after the first paint. */
export const SECTIONS = [Letter, Programme, Venues, Family, Host, Closing];
