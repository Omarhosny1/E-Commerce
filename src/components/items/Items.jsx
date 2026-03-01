import React from 'react'
import './items.css'
import tab from '../../assets/download.png'
import Android from '../../assets/Samsung-Galaxy-S25-Ultra-5G-removebg-preview.png'
import iphone16 from '../../assets/iPhone-16-pro-silver-1.png'
import laptop from '../../assets/labtop-hp-15.webp'
import watch from '../../assets/smart-watch.png'
const Items = () => {
  return (
    <div className='mt-5 items'>
        <h2 className='fs-1 text-center text-primary'>what we provided?</h2>
        <div className="all-items  w-100">
            <div className="item-sel">
                <div className="photo rounded-circle">
                    <img src={iphone16} alt="" />
                </div>
                    <p>Apple</p>
            </div>
            <div className="item-sel">
                <div className="photo rounded-circle">
                    <img src={Android} alt="" />
                </div>
                    <p>Android</p>
            </div>
            <div className="item-sel">
                <div className="photo rounded-circle d-flex flex-column align-items-center justify-content-evenly">
                    <img src={laptop} alt="" />
                </div>
                    <p>laptops</p>
            </div>
            <div className="item-sel">
                <div className="photo rounded-circle">
                    <img src={watch} alt="" />
                </div>
                    <p>smart watches</p>
            </div>
            <div className="item-sel">
                <div className="photo rounded-circle">
                    <img src={tab} alt="" />
                </div>
                    <p>tablets</p>
            </div>
        </div>
    </div>
  )
}

export default Items
