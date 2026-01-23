import { useKeenSlider } from 'keen-slider/react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

const slides = [
  {
    id: 's1',
    kicker: 'New Season',
    title: 'Headphones\n30% OFF',
    text: 'High quality sound, premium comfort, and hot deals this week.',
    image: 'https://placehold.co/860x520/png?text=Headphones+Hero',
    link: '/shop',
  },
  {
    id: 's2',
    kicker: 'Hot Deals',
    title: 'Drones\n20% OFF',
    text: 'Capture cinematic shots and explore the sky with new arrivals.',
    image: 'https://placehold.co/860x520/png?text=Drone+Hero',
    link: '/shop',
  },
]

export default function HomeSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    loop: true,
    slides: { perView: 1, spacing: 0 },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel)
    },
  })

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      if (instanceRef.current) {
        instanceRef.current.next()
      }
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(interval)
  }, [instanceRef])

  return (
    <div className="heroSection">
      <div className="container">
        <div ref={sliderRef} className="keen-slider hero">
          {slides.map((s) => (
            <div className="keen-slider__slide" key={s.id}>
              <div className="heroSlide">
                <div>
                  <div className="heroKicker">{s.kicker}</div>
                  <div className="heroTitle">
                    {s.title.split('\n').map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                  <p className="heroText">{s.text}</p>
                  <Link className="btn btnPrimary" to={s.link}>
                    Shop Now
                  </Link>
                </div>
                <div className="heroSlideRight">
                  <img src={s.image} alt="Hero" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Slider indicators */}
        <div className="sliderIndicators">
          {slides.map((_, idx) => (
            <button
              key={idx}
              className={`sliderDot ${currentSlide === idx ? 'active' : ''}`}
              onClick={() => instanceRef.current?.moveToIdx(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
        
        {/* Navigation arrows */}
        <button
          className="sliderArrow sliderArrowPrev"
          onClick={() => instanceRef.current?.prev()}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          className="sliderArrow sliderArrowNext"
          onClick={() => instanceRef.current?.next()}
          aria-label="Next slide"
        >
          ›
        </button>
      </div>
    </div>
  )
}
