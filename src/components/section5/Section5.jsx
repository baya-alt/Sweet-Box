import React, { useState } from 'react'
import './section5.css'
import bulut3 from '../../assets/bulut3.png'
import bulut4 from '../../assets/bulut4.png'
import woman2 from '../../assets/woman2.png'
import woman3 from '../../assets/woman3.png'

const reviews = [
  {
    title: '«Результат дико порадовал, друзья были в восторге»',
    text: `Заказала капкейки, как подарок на Новый год. Делать заказ было легко и приятно, а результат дико порадовал — друзья были в восторге. И оформление, и вкус капкейков были просто замечательные. Обязательно буду заказывать ещё. Уже строю планы, чтобы попробовать все начинки. Даже кушать было жалко — такая красота!`,
    author: 'Елена Демидова',
    city: 'Санкт-Петербург',
    img: woman2,
  },
  {
    title: '«Спасибо за прекрасные капкейки, всё на высоте»',
    text: `Вставьте отзыв целиком или часть отзыва клиента. Никогда не выдумывайте отзывы самостоятельно — фальшивые отзывы всегда видно. Опишите конечный результат, который получил человек после работы с вами. Что конкретно ему это дало. Можно описывать результат в цифрах, чтобы была конкретика.`,
    author: 'Ирина Ларионова',
    city: 'Санкт-Петербург',
    img: woman3,
  },
]

function Section5() {
  const [index, setIndex] = useState(0)

  const nextSlide = () => setIndex((prev) => (prev + 1) % reviews.length)
  const prevSlide = () => setIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  const goTo = (i) => setIndex(i)

  const { title, text, author, city, img } = reviews[index]

  return (
    <div className='section5'>
      <img src={bulut3} className='bulut3' alt='' />
      <h1>Почитайте отзывы довольных клиентов</h1>

      <div className='sliderWrap'>
        <div className='cardWrap'>
          <div className='card fade'>
            <div className='quoteMark'>„</div>

            <div className='textpart'>
              <h3 className='quoteTitle'>{title}</h3>
              <p className='quoteText'>{text}</p>
              <button className='readMore'>Читать отзыв полностью</button>
            </div>

            <div className='person'>
              <img src={img} alt={author} />
              <h4>{author}</h4>
              <p className='city'>{city}</p>
            </div>
          </div>
        </div>

        <div className='controls'>
          <button className='arrow' onClick={prevSlide} aria-label='prev'>&lt;</button>

          <div className='dots'>
            {reviews.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === index ? 'active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`go to ${i + 1}`}
              />
            ))}
          </div>

          <button className='arrow' onClick={nextSlide} aria-label='next'>&gt;</button>
        </div>
      </div>

      <img src={bulut4} className='bulut4' alt='' />
    </div>
  )
}

export default Section5
