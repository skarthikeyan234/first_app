import { useState } from 'react'
import '../styles/Banner.css'

export function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: 'Save on international!',
      subtitle: 'Up to ₹25,000 Off',
      cta: 'Book now',
      code: 'CODE: FKINT',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Mega Sale!',
      subtitle: 'Up to 70% Off',
      cta: 'Shop now',
      code: 'Limited time',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="banner">
      <button className="banner-nav prev" onClick={prevSlide}>❮</button>
      
      <div 
        className="banner-content"
        style={{ background: slides[currentSlide].color }}
      >
        <div className="banner-text">
          <h2>{slides[currentSlide].title}</h2>
          <p className="banner-subtitle">{slides[currentSlide].subtitle}</p>
          <button className="banner-cta">{slides[currentSlide].cta}</button>
          <div className="banner-code">{slides[currentSlide].code}</div>
        </div>
        <div className="banner-image">✈️</div>
      </div>

      <button className="banner-nav next" onClick={nextSlide}>❯</button>

      <div className="banner-dots">
        {slides.map((_, idx) => (
          <span 
            key={idx}
            className={`dot ${idx === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(idx)}
          />
        ))}
      </div>
    </div>
  )
}
