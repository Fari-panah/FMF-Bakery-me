
import { useState } from "react";
import { Link } from "react-router-dom";
import "./PromoSection.css";

const slides = [
  {
    title: "20% Off Your First Order",
    description:
      "Enjoy the warmth of freshly baked goods! Get 20% off your first order and experience handcrafted delights.",
    badge: "20%",
    badgeText: "OFF",
    badgeSmall: "YOUR FIRST ORDER",
    button: "Explore Our Menu",
    link: "/menu",
  },
  {
    title: "Buy 1 Get 1 Free",
    description:
      "For a limited time, buy any bread and get another one absolutely free! Don't miss this delicious offer.",
    badge: "1+1",
    badgeText: "FREE",
    badgeSmall: "SPECIAL OFFER",
    button: "Shop Now",
    link: "/menu",
  },
  {
    title: "Free Shipping on Orders Over €50",
    description:
      "Get free shipping on all orders over €50. Order your favorite baked goods now and enjoy doorstep delivery!",
    badge: "€50",
    badgeText: "ORDER",
    badgeSmall: "FREE SHIPPING",
    button: "Order Now",
    link: "/menu",
  },
  {
    title: "About Us",
    description:
      "At TestBakery, we are passionate about crafting the finest baked goods. Every product is made with love and the best ingredients to ensure top quality for our customers.",
    badge: "100%",
    badgeText: "FRESH",
    badgeSmall: "MADE WITH LOVE",
    button: "Our Story",
    link: "/about",
  },
];

const PromoSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      (prev - 1 + slides.length) % slides.length
    );
  };

  const slide = slides[currentSlide];

  return (
    <section className="promo-section">
      <div className="promo-overlay">

        <button
          className="promo-arrow prev-arrow"
          onClick={prevSlide}
          aria-label="Previous promotion"
        >
          &#10094;
        </button>

        <div className="promo-content" key={currentSlide}>
          <span className="promo-label">
            A LITTLE TREAT FOR YOU
          </span>

          <h2>{slide.title}</h2>

          <p>{slide.description}</p>

          <Link to={slide.link} className="promo-btn">
            {slide.button}
            <span>→</span>
          </Link>
        </div>

        <div className="promo-discount" key={`badge-${currentSlide}`}>
          <span className="discount-number">
            {slide.badge}
          </span>
          <span className="discount-text">
            {slide.badgeText}
          </span>
          <span className="discount-small">
            {slide.badgeSmall}
          </span>
        </div>

        <button
          className="promo-arrow next-arrow"
          onClick={nextSlide}
          aria-label="Next promotion"
        >
          &#10095;
        </button>

        <div className="promo-dots">
          {slides.map((item, index) => (
            <button
              key={index}
              className={`promo-dot ${
                currentSlide === index ? "active" : ""
              }`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to promotion ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default PromoSection;
