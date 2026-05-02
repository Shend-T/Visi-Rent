import "./Footer.css";

import { FaWhatsapp, FaViber, FaInstagram, FaFacebook } from "react-icons/fa";
import { SiGooglemaps } from "react-icons/si";

const WHATSAPP_NUMBER = "+38345583663";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Pershendetje deshta me ju shenu per nje veture.",
);

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/BRP5fTB2xq94m8R29";

const INSTAGRAM_URL = "https://www.instagram.com/rentacar_visii/";
const FACEBOOK_URL = "https://facebook.com/";

function Footer() {
  return (
    <footer className="vr-footer">
      <div className="vr-footer-inner">
        <div className="vr-footer-brand">
          <h2>VisiRent</h2>
          <p>Merre veturën që e don, kur të don.</p>
        </div>

        <div className="vr-footer-grid">
          <div className="vr-footer-section">
            <h3>Kontakti</h3>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank"
              rel="noreferrer"
              className="vr-footer-link vr-footer-whatsapp"
            >
              {/* WhatsApp */}
              <FaWhatsapp size={20} />
              Na Shëno Në WhatsApp
            </a>
            <a
              href={`viber://chat?number=${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="vr-footer-link vr-footer-viber"
              onClick={(e) => {
                // On desktop, viber:// links often fail silently — copy number as fallback
                const isMobile = /iPhone|iPad|iPod|Android/i.test(
                  navigator.userAgent,
                );
                if (!isMobile) {
                  e.preventDefault();
                  navigator.clipboard.writeText(WHATSAPP_NUMBER).then(() => {
                    alert(`Numri u kopjua: ${WHATSAPP_NUMBER}`);
                  });
                }
              }}
            >
              {/* WhatsApp */}
              <FaViber size={20} />
              Na Shëno Në Viber
            </a>
          </div>

          <div className="vr-footer-section">
            <h3>Lokacioni</h3>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="vr-footer-link"
            >
              <SiGooglemaps size={20} />
              Na gjej në Google Maps
            </a>
          </div>

          <div className="vr-footer-section">
            <h3>Rrjetet Sociale</h3>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="vr-footer-link"
            >
              <FaInstagram size={20} />
              Na shiko në Instagram
            </a>
            {/* <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
              className="vr-footer-link"
            >
              <FaFacebook />
            </a> */}
          </div>
        </div>

        <div className="vr-footer-bottom">
          <span>
            © {new Date().getFullYear()} VisiRent – Rent a Car në Prishtinë,
            Kosovë. Shërbim i besueshëm për makina me qera ditore dhe afatgjate.
          </span>

          <div className="vr-footer-links">
            <a href="/veturat">Makina me qira</a>
            <a href="/#rreth-nesh">Rreth nesh</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
