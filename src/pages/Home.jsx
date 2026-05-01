import { Link } from "react-router-dom";
import logoWhite from "../assets/logo-white.png";
import "./Home.css";

function Home() {
  return (
    <main className="vr-page vr-home">
      <section className="vr-hero">
        <div className="vr-hero-content">
          <h1>Merr me qera veturën më të mirë.</h1>
          <p>
            Zgjidhni nga një makinë të besueshme për udhëtimin tuaj të ardhshëm.
            Periudha fleksibile qeraje, çmime transparente dhe shërbim miqësor.
          </p>
          <div className="vr-hero-actions">
            <Link to="/cars" className="vr-btn vr-btn-primary">
              Shiko të gjitha veturat
            </Link>
            <a href="#how-it-works" className="vr-btn vr-btn-ghost">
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

      <section id="how-it-works" className="vr-section">
        <h2>Si punon qeraja me VisiRent</h2>
        <div className="vr-steps">
          <div className="vr-step">
            <span className="vr-step-number">1</span>
            <h3>Shiko të gjithë katallogun</h3>
            <p>Zgjedh opcionin më atraktiv për ju</p>
          </div>
          <div className="vr-step">
            <span className="vr-step-number">2</span>
            <h3>Zgjidh datën</h3>
            <p>Zgjith datën e marrjes dhe lëshimit.</p>
          </div>
          <div className="vr-step">
            <span className="vr-step-number">3</span>
            <h3>Confirmo me WhatsApp/Viber</h3>
            <p>
              Na shëno/thirr përmes WhatsApp/Viber dhe e finalizojmë
              marrveshjen.
            </p>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="vr-section"
        // style={{ margin: "-a5vh 0" }}
      >
        <h2>Rreth Nesh</h2>

        <p>
          Rent a Car VISI SH.P.K. është kompani e specializuar në ofrimin e
          shërbimeve të makinave me qira në Prishtinë dhe më gjerë. Ne ofrojmë
          automjete të mirëmbajtura, të sigurta dhe me çmime konkurruese, duke
          garantuar komoditet dhe besueshmëri për çdo klient. Qëllimi ynë është
          të ofrojmë shërbim të shpejtë, korrekt dhe fleksibil, duke u
          përshtatur me nevojat e klientëve tanë, si për përdorim personal ashtu
          edhe biznesor.
        </p>
      </section>

      <section id="legal-gps-notice" className="vr-section vr-legal-section">
        <h2>Legaliteti</h2>
        <div className="vr-legal-card">
          <p className="vr-legal-intro">
            Duke marrë me qira një veturë nga VisiRent, ju pranoni kushtet tona
            të përdorimit. Ju lutemi lexoni me kujdes informacionin e mëposhtëm.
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
              regjistrojnë dhe transmetojnë të dhëna gjatë periudhës së qirasë.
              Kjo mund të përfshijë:
            </p>
            <ul>
              <li>Vendndodhja dhe lëvizja e automjetit</li>
              <li>Shpejtësia dhe sjellja gjatë vozitjes</li>
              <li>Distanca e përshkuar dhe historiku i udhëtimit</li>
            </ul>
            <p>
              Këto të dhëna përdoren për menaxhimin e flotës, sigurinë, dhe për
              të siguruar pajtueshmërinë me marrëveshjen e qirasë. Duke marrë
              një makinë me qera, ju pranoni këtë mbledhje dhe përdorim të të
              dhënave.
            </p>
          </div>

          <p className="vr-legal-footer">
            Për më shumë detaje mund të na kontaktoni
          </p>
        </div>
      </section>
    </main>
  );
}

export default Home;
