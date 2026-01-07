import React from 'react'
import './header.css'
import head from '../../assets/backgrount1.png'

function Header() {
    return (
        <div className='header'>
            <img src={head} alt="" />
            <div className="header1">
                <h1>Сладкий сундук</h1>
                <p>📍 г. Бишкек<br />
                    <span>ул. Турусбекова, 109/1</span>
                </p>
                <h4>📞 +996 505 707 909<br />
                    <span>Ежедневно с 9:00 до 20:00</span>
                </h4>
            </div>
            <div className="section">
                    <button>вкуснейшие</button>
                    <h1>Пирожные и капкейки <br />
                        от 150 ₽/шт. с доставкой <br />
                        по Санкт Петербургу</h1>
                    <p>Приготовим за 3 часа в день заказа. <br />
                        Доставка на авто в холодильнике.</p>
                    <div className="mini">
                        <button>Перейти в каталог</button>
                        <p>9 различных <br />
                            видов на выбор</p>
                    </div>
                </div>
        </div>
    )
}

export default Header
