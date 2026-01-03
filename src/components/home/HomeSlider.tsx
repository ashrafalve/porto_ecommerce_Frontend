import { useKeenSlider } from 'keen-slider/react'
import { Link } from 'react-router-dom'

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
  const [ref] = useKeenSlider<HTMLDivElement>({
    loop: true,
    slides: { perView: 1, spacing: 0 },
  })

  return (
    <div className="heroSection">
      <div className="container">
        <div ref={ref} className="keen-slider hero">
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
      </div>
    </div>
  )
}
