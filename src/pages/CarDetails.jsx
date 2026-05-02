import { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";
import "./CarDetails.css";
import { cars } from "../shared/mockCars";

const SITE_URL = "https://rentacarvisi.com/";

function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const car = useMemo(
    () => cars.find((item) => String(item.id) === String(id)),
    [id],
  );

  if (!car) {
    return (
      <>
        <Helmet>
          <title>Makina nuk u gjet – RentACar Visi</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <main className="vr-page vr-details">
          <p>Makina nuk u gjet.</p>
          <button
            type="button"
            className="vr-btn vr-btn-ghost"
            onClick={() => navigate("/veturat")}
          >
            Kthehu tek lista e makinave
          </button>
        </main>
      </>
    );
  }

  const pageTitle = `${car.brand} ${car.name} me Qera – Rent A Car Visi Kosovë`;
  const pageDescription = car.description
    ? `${car.description} Merr me qera ${car.brand} ${car.name} në Prishtinë me çmim fleksibil dhe sigurimi KASKO.`
    : `Merr me qera ${car.brand} ${car.name} në Prishtinë, Kosovë. Çmim fleksibil, sigurimi KASKO dhe suport 24/7.`;
  const pageUrl = `${SITE_URL}/veturat/${id}`;
  const pageImage = car.image || `${SITE_URL}/og-image.png`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={pageUrl} />

        <meta property="og:type" content="product" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={pageImage} />
        <meta property="og:locale" content="sq_AL" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Car",
            name: `${car.brand} ${car.name}`,
            description: pageDescription,
            image: pageImage,
            brand: {
              "@type": "Brand",
              name: car.brand,
            },
            vehicleTransmission: car.transmission,
            fuelType: car.fuel,
            vehicleSeatingCapacity: car.doors,
            offers: {
              "@type": "Offer",
              priceCurrency: "EUR",
              availability: "https://schema.org/InStock",
              seller: {
                "@type": "CarRental",
                name: "Rent A Car Visi",
                url: SITE_URL,
              },
            },
          })}
        </script>
      </Helmet>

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
                alt={`${car.brand} ${car.name} Me Qera Ne Kosov`}
                className="vr-details-hero-img"
              />
            ) : (
              <div className="vr-details-hero" aria-hidden="true" />
            )}
          </div>

          <div className="vr-details-content">
            <h1>{car.name}</h1>
            <p className="vr-details-subtitle">{car.description}</p>

            <div className="vr-details-meta">
              <div className="details-main">
                <span className="vr-details-label">Brendi</span>
                <span style={{ color: "#025d95" }}>{car.brand}</span>
              </div>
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
                <span>{car.seats}</span>
              </div>
              <div>
                <span className="vr-details-label">Viti</span>
                <span>{car.year}</span>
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
                  `Pershendetje, jam i interesuar per kete makine ${car.brand} ${car.name}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                Na shëno në Whatsapp Për Ketë Makinë
              </a>
              <button
                type="button"
                className="vr-btn vr-btn-ghost"
                onClick={() => navigate("/veturat")}
              >
                Shiko të gjitha veturat
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default CarDetails;
