import React from 'react'
import './section3.css'
import bulut1 from '../../assets/bulut1.png'
import bulut2 from '../../assets/bulut2.png'
import phone from '../../assets/phone 1.png'

function Section3() {
    return (
        <div className='section3'>
            <img src={bulut1} className='bulut1' alt="" />
            <div className="section33">
                <img src={phone} className='phone' alt="" />
                <div className="section333">
                    <button className='btn1'>Не нашли то что нужно?</button>
                    <h1>Приготовим заказ <br />
                        любой сложности <br />
                        по фото или эскизу</h1>
                    <p>Загрузите фотографию или эскиз капкейков <br />
                        и мы рассчитаем стоимость за 30 минут</p>
                        <button className='btn2'>Загрузить фотографию</button>
                </div>
            </div>
            <img src={bulut2} className='bulut2' alt="" />
        </div>
    )
}

export default Section3
