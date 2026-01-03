import { useKeenSlider } from 'keen-slider/react'
import { Link } from 'react-router-dom'
import { banners } from '../../data/banners'

export default function BannersRow() {
  const [ref] = useKeenSlider<HTMLDivElement>({
    loop: true,
    slides: { perView: 3, spacing: 14 },
    breakpoints: {
      '(max-width: 1199px)': { slides: { perView: 3, spacing: 14 } },
      '(max-width: 991px)': { slides: { perView: 2, spacing: 12 } },
      '(max-width: 575px)': { slides: { perView: 1, spacing: 10 } },
    },
  })

  return (
    <div className="section">
      <div className="container">
        <div className="sectionTitle">Banners</div>

        <div ref={ref} className="keen-slider">
          {banners.map((b) => (
            <div className="keen-slider__slide" key={b.id}>
              <Link to={b.link} className="bannerCard">
                <img src={b.image} alt={b.title} />
                <div className="bannerOverlay">
                  <h3>{b.title}</h3>
                  {b.subtitle ? <p>{b.subtitle}</p> : null}
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
