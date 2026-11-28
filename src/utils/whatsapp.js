import { site } from "../data/site.js";

export const waLink = (message = "Hi, I'd like to reserve a table") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;