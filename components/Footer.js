import { business, credits } from "@/lib/content";
import { waLink } from "@/lib/wa";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div>
          <div className="foot-brand">{business.name}</div>
          <p>{business.tagline}<br />{business.location}</p>
        </div>
        <div>
          <p>{business.address}</p>
          <p><a href={`tel:${business.phone.replace(/\s/g, "")}`}>{business.phone}</a><br />{business.email}</p>
        </div>
        <div className="credits"><strong>Photo credits</strong>{credits.map((c) => (<p key={c}>{c}</p>))}</div>
        <p className="copy">© {new Date().getFullYear()} {business.name}. Sample design preview.</p>
      </footer>
      <a className="fab" href={waLink()} target="_blank" rel="noreferrer" aria-label="Book on WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11 11 0 003.4 17.3L2 22l4.8-1.3A11 11 0 1020.5 3.5zM12 20a8.9 8.9 0 01-4.5-1.2l-.3-.2-2.8.8.8-2.7-.2-.3A8.9 8.9 0 1112 20zm4.9-6.6c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.3 7.3 0 01-3.6-3.1c-.3-.4.3-.4.8-1.4a.5.5 0 000-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.900 11.900 0 004.600 4c1.700.7 2.400.8 3.200.7a2.700 2.700 0 001.800-1.300 2.200 2.200 0 00.2-1.300c-.1-.1-.3-.2-.6-.3z"/></svg>
      </a>
    </>
  );
}
