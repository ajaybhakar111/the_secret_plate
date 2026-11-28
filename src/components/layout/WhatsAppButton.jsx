import { waLink } from "../../utils/whatsapp.js";

export default function WhatsAppButton() {
  return <a className="whatsapp" href={waLink()} target="_blank" rel="noreferrer">WhatsApp</a>;
}