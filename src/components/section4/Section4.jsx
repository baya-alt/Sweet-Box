import React from 'react'
import './section4.css'
import imgred from '../../assets/kyzylwom.png'
import imggreen from '../../assets/greenwom.png'
import woman from '../../assets/woman.png'

function Section4() {
    return (
        <div className='section4'>
            <div className="mini1">
                <button className='btn3'>Кто будет готовить?</button>
                <h1>Лично приготовлю <br />
                    и всё красиво упакую <br />
                    для вашего события</h1>
                <ul>
                    <li>Проконсультирую по выбору капкейков <br />
                        и придумаю нестандартную идею</li>
                    <li>Приготовлю капкейки для вашего события, <br />
                        которые обязательно всем понравятся </li>
                    <li>Аккуратно и красиво всё упакую, если <br />
                        вы хотите сделать приятный подарок</li>
                </ul>
                <button className='btn4'>Задать вопрос Юлии</button>
            </div>
            <div className="mini2">
                <img src={imgred} className='imgred' alt="" />
                <img src={imggreen} className='imggreen' alt="" />
                <img src={woman} className='woman' alt="" />
            </div>
        </div>
    )
}

export default Section4

