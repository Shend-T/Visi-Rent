import { Link } from "react-router-dom";
import "./CarsCatalog.css";

import { cars } from "../shared/mockCars";

function CarsCatalog() {
  return (
    <main className="vr-page vr-catalog">
      <header className="vr-page-header on-load-anim-card">
        <h1>Veturat Tona</h1>
        <p>Zgjedh makinën që të pëlqen ty më së shumti.</p>
      </header>

      <section className="vr-catalog-grid">
        {cars.map((car) => (
          <article key={car.id} className="vr-car-card on-load-anim-card">
            <div className="vr-car-image">
              {car.image ? (
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.name}`}
                  loading="lazy"
                />
              ) : (
                <span>{car.brand}</span>
              )}
            </div>

            <div className="vr-car-body">
              <h2>{car.name}</h2>
              <p className="vr-car-meta">
                {car.transmission} · {car.seats} Ulëse · {car.fuel}
              </p>
              <p className="vr-car-price">
                <span>{car.pricePerDay} €/day</span>
                <span className="vr-car-price-note">Sigurimi KASKO</span>
              </p>
              <div className="vr-car-footer">
                <span className="vr-car-badge">{car.category}</span>
                <Link
                  to={`/veturat/${car.id}`}
                  className="vr-btn vr-btn-primary"
                >
                  Shiko Detajet!
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default CarsCatalog;
