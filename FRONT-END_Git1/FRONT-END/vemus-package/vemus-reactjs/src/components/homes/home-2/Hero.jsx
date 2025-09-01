import React, { useState, useEffect } from "react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";

export default function Hero() {
  const [sliderData, setSliderData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSliderData = async () => {
      try {
        const response = await fetch("http://localhost:8080/products/hero-sliders");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setSliderData(data.sliderData);
      } catch (err) {
        console.error("Error fetching slider data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSliderData();
  }, []);

  if (loading) {
    return (
      <div className="tf-slideshow">
        <div className="slider-loading">
          <p>Loading slides...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tf-slideshow">
        <div className="slider-error">
          <p>Error loading slides: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tf-slideshow">
      <Swiper
        dir="ltr"
        className="swiper tf-swiper sw-slide-show slider_effect_fade"
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        loop
        autoplay={{
          delay: 3000,
        }}
        pagination={{
          clickable: true,
          el: ".spd8",
        }}
      >
        {sliderData.map((slide, index) => (
          <SwiperSlide className="swiper-slide" key={index}>
            <div className="slider_wrap">
              <div className="sld-image">
                <img
                  src={slide.image}
                  alt=""
                  className="lazyload"
                  width={500}
                  height={100}
                />
              </div>
              <div className="sld-content">
                <div className="container">
                  <div className="row">
                    <div className="col-12">
                      <div className="content-sld">
                        <p className="title-sld lt-sp-t2 font-2 fade-item fade-item-1">
                          <span className="fst-italic">
                            {slide.titleItalic}
                          </span>
                          <br className="d-none d-sm-block" />
                          {slide.titleRest}
                        </p>
                        <p className="sub-title-sld fade-item fade-item-2">
                          {slide.subtitle}
                        </p>
                        <div className="fade-item fade-item-3">
                          <Link
                            to={`/shop-collection-list`}
                            className="tf-btn btn-fill-white animate-btn animate-dark fw-medium"
                          >
                            Shop Collection
                            <i className="icon-arrow-right fs-24" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        <div className="sw-dot-default style-white tf-sw-pagination type-sld spd8" />
      </Swiper>
    </div>
  );
}