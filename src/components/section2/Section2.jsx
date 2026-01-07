import React from 'react'
import './section2.css'
import { allData } from './data'

function Section2() {
  return (
    <div className='hh1'>
      <h1 className='hhh1'>Для любых событий и дорогих вам людей</h1>
      <div className="parent">
        <div className="container">
           {
            allData.map((el) => {
                return(
                <div>
                    <img src={el.img} alt="" />
                    <h2>{el.name}</h2>
                    <p>{el.p}</p>
                    <h1>{el.summa}</h1>
                    <h3>{el.btn}</h3>
                </div>
                )
            }) 
           }
        </div>
      </div>
    </div>
  )
}

export default Section2
