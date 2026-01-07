import React, { useState } from 'react'
import bulut11 from '../../assets/bulut1.png'
import './footer.css'

function Footer() {
  const [agree, setAgree] = useState(false)

  return (
    <div className='footer'>
      <img src={bulut11} alt="" />
      <div className="footerin">
        <h1>Чтобы сделать заказ, укажите ваш телефон</h1>
        <p>Мы перезвоним в течении 15 минут, чтобы уточнить ваши пожелания</p>

        <input className='input1' type="text" placeholder='📞 Номер телефона' />
        <button>Сделать заказ</button>

        <div className="agree-block">
          <label>
            <input
              type="checkbox"
              checked={agree}
              onChange={() => setAgree(!agree)}
            />
            <p>
              Нажимая на кнопку, вы соглашаетесь с{' '}
              <a href="#">условиями обработки персональных данных</a>
            </p>
          </label>
        </div>
      </div>
      <div className="footer2">
        <ul className='ul1'>
          <li><a href="">Согласие на обработку данных</a></li>
          <li><a href="">Служба поддержки</a></li>
          <li><a href="">Политика конфиденциальности</a></li>
        </ul>
        <ul className='ul2'>
          <li>
            <a href="">© nazvaniesaita.ru, 2054 | Название компании или ИП ОГРН 0000000000000</a>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Footer
