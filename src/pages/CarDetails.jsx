import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./CarDetails.css";
import { cars } from "../shared/mockCars";

function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const car = useMemo(
    () => cars.find((item) => String(item.id) === String(id)),
    [id],
  );

  if (!car) {
    return (
      <main className="vr-page vr-details">
        <p>Car not found.</p>
        <button
          type="button"
          className="vr-btn vr-btn-ghost"
          onClick={() => navigate("/cars")}
        >
          Back to catalog
        </button>
      </main>
    );
  }

  return (
    <main className="vr-page vr-details">
      <button
        type="button"
        className="vr-back-link"
        onClick={() => navigate(-1)}
      >
        ← Kthehu
      </button>

      <section className="vr-details-layout">
        <div className="vr-details-visual">
          {car.image ? (
            <img
              src={car.image}
              alt={`${car.brand} ${car.name}`}
              className="vr-details-hero-img"
            />
          ) : (
            <div className="vr-details-hero" aria-hidden="true" />
          )}
        </div>

        <div className="vr-details-content">
          <h1>
            {car.brand} {car.name}
          </h1>
          <p className="vr-details-subtitle">{car.description}</p>

          <div className="vr-details-meta">
            <div>
              <span className="vr-details-label">Kategoria</span>
              <span>{car.category}</span>
            </div>
            <div>
              <span className="vr-details-label">Lloji</span>
              <span>{car.transmission}</span>
            </div>
            <div>
              <span className="vr-details-label">Karburanti</span>
              <span>{car.fuel}</span>
            </div>
            <div>
              <span className="vr-details-label">Ulëset</span>
              <span>{car.doors}</span>
            </div>
          </div>

          <div className="vr-details-price">
            <span className="vr-details-price-main">
              {/* {car.pricePerDay} €/ dita */}
              Çmimi fleksibil.
            </span>
            <span className="vr-details-price-note">Sigurimi KASKO</span>
          </div>

          <div className="vr-details-actions">
            <a
              className="vr-btn vr-btn-primary"
              href={`https://wa.me/1234567890?text=${encodeURIComponent(
                `Hi, I'm interested in renting the ${car.brand} ${car.name}.`,
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Na shëno në Whatsapp Për Ketë Makinë
            </a>
            <button
              type="button"
              className="vr-btn vr-btn-ghost"
              onClick={() => navigate("/cars")}
            >
              Shiko të gjitha veturat
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default CarDetails;
