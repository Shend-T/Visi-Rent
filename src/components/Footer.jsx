import "./Footer.css";

import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";

const WHATSAPP_NUMBER = "+38345583663";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Pershendetje deshta me ju shenu per nje veture.",
);

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/q7kuGXtgbE9NbqMN7";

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
              <FaInstagram />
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
            © {new Date().getFullYear()} VisiRent. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
