import { Link } from "react-router-dom";
import logoWhite from "../assets/logo-white.png";
import "./Home.css";

import { Helmet } from "react-helmet-async";

function Home() {
  return (
    <>
      <Helmet>
        <title>Rent A Car Visi – Makinë me Qera në Prishtinë, Kosovë</title>
        <meta
          name="description"
          content="Rent A Car Visi ofron shërbime të makinave me qera në Prishtinë dhe Kosovë. Çmime transparente, automjete të sigurta, marrje në aeroport dhe suport 24/7."
        />
        <meta
          name="keywords"
          content="makinë me qera kosovë, rent a car prishtinë, qera veture kosovë, rent a car kosovo, makina me qera prishtinë"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://rentacarvisi.com/" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rentacarvisi.com/" />
        <meta
          property="og:title"
          content="VisiRent – Makinë me Qera në Prishtinë, Kosovë"
        />
        <meta
          property="og:description"
          content="Makinë me qera në Prishtinë me çmime transparente, automjete të sigurta dhe suport 24/7."
        />
        <meta
          property="og:image"
          content="https://rentacarvisi.com/og-image.png"
        />
        <meta property="og:locale" content="sq_AL" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CarRental",
            name: "VisiRent – Rent a Car Kosovo",
            description:
              "Shërbime të makinave me qera në Prishtinë dhe Kosovë.",
            url: "https://rentacarvisi.com",
            telephone: "+38345583663",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Prishtinë",
              addressCountry: "XK",
            },
            areaServed: "Kosovo",
            openingHoursSpecification: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "00:00",
              closes: "23:59",
            },
          })}
        </script>
      </Helmet>
      <main className="vr-page vr-home on-load-anim">
        <section className="vr-hero">
          <div className="vr-hero-content">
            <h1>Merr me qera veturën më të mirë.</h1>
            <p>
              Zgjidhni nga një makinë të besueshme për udhëtimin tuaj të
              ardhshëm. Periudha fleksibile qeraje, çmime transparente dhe
              shërbim miqësor.
            </p>
            <div className="vr-hero-actions">
              <Link to="/veturat" className="vr-btn vr-btn-primary">
                Shiko të gjitha veturat
              </Link>
              <a href="#si-punon" className="vr-btn vr-btn-ghost">
                Si punon
              </a>
            </div>
            <div className="vr-hero-tags">
              <span>Marrja Në Aeroport</span>
              <span>Transparencë Totale</span>
              <span>Suport 24/7</span>
            </div>
          </div>
          <div className="vr-hero-visual" aria-hidden="true">
            <div className="vr-hero-card vr-hero-card-logo">
              <img src={logoWhite} alt="" className="vr-hero-logo" />
            </div>
          </div>
        </section>

        <section id="si-punon" className="vr-section">
          <h2>Si punon qeraja me VisiRent</h2>
          <div className="vr-steps">
            <div className="vr-step">
              <span className="vr-step-number">1</span>
              <h3>Shiko të gjithë katallogun</h3>
              <p>Zgjedh opcionin më atraktiv për ju</p>
            </div>
            <div className="vr-step">
              <span className="vr-step-number">2</span>
              <h3>Confirmo me WhatsApp/Viber</h3>
              <p>
                Na shëno/thirr përmes WhatsApp/Viber dhe e finalizojmë
                marrveshjen.
              </p>
            </div>
            <div className="vr-step">
              <span className="vr-step-number">3</span>
              <h3>Zgjidh datën</h3>
              <p>Zgjith datën e marrjes dhe lëshimit, dhe udhëto këndshëm.</p>
            </div>
          </div>
        </section>

        <section id="rreth-nesh" className="vr-section">
          <h2>Rreth Nesh</h2>

          <p>
            Rent a Car VISI SH.P.K. është kompani e specializuar në ofrimin e
            shërbimeve të makinave me qera në Prishtinë dhe më gjerë. Ne ofrojmë
            automjete të mirëmbajtura, të sigurta dhe me çmime konkurruese, duke
            garantuar komoditet dhe besueshmëri për çdo klient. Qëllimi ynë
            është të ofrojmë shërbim të shpejtë, korrekt dhe fleksibil, duke u
            përshtatur me nevojat e klientëve tanë, si për përdorim personal
            ashtu edhe biznesor.
          </p>
        </section>

        <section id="legal-gps-notice" className="vr-section vr-legal-section">
          <h2>Legaliteti</h2>
          <div className="vr-legal-card">
            <p className="vr-legal-intro">
              Duke marrë me qera një veturë nga VisiRent, ju pranoni kushtet
              tona të përdorimit. Ju lutemi lexoni me kujdes informacionin e
              mëposhtëm.
            </p>
            <div className="vr-gps-notice">
              <h3>Patent Shoferi</h3>
              <p>
                Për të marrë makinë me qera, duhet të keni patent shofer valid.
              </p>
            </div>

            <div className="vr-gps-notice">
              <h3>Monitorim me GPS</h3>
              <p>
                Të gjitha automjetet tona janë të pajisura me pajisje GPS që
                regjistrojnë dhe transmetojnë të dhëna gjatë periudhës së
                qerasë. Kjo mund të përfshijë:
              </p>
              <ul>
                <li>Vendndodhja dhe lëvizja e automjetit</li>
                <li>Shpejtësia dhe sjellja gjatë vozitjes</li>
                <li>Distanca e përshkuar dhe historiku i udhëtimit</li>
              </ul>
              <p>
                Këto të dhëna përdoren për menaxhimin e flotës, sigurinë, dhe
                për të siguruar pajtueshmërinë me marrëveshjen e qerasë. Duke
                marrë një makinë me qera, ju pranoni këtë mbledhje dhe përdorim
                të të dhënave.
              </p>
            </div>

            <p className="vr-legal-footer">
              Për më shumë detaje mund të na kontaktoni
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
