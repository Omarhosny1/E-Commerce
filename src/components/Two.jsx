import React from 'react'

const Two = () => {
    return (
        <div className='tab-wat container mt-5 mb-5 rounded-5'>
            <div className='tab h-100 pb-3'>
                <p>TABLET</p>
                <h1>Apple ipad air</h1>
                <p className='w-100'> iPad is a line of tablet computers designed, developed and marketed by Apple Inc., which run the iOS and iPad OS mobile operating systems.</p>
                <button type="submit" className='btn border-4 rounded-5 w-25'>Buy Now <i class='bx bx-chevron-right'></i></button>
            </div>
            <div className='wat pb-3'>
                <p>SMART</p>
                <h1>Apple watch</h1>
                <p className='w-100'> Apple Watch is a line of smartwatches produced by Apple Inc. It incorporates fitness tracking, health-oriented capabilities.</p>
                <button type="submit" className='btn btn-primary border-4 rounded-5 w-25'>Buy Now <i class='bx bx-chevron-right'></i></button>
            </div>
        </div>
    )
}

export default Two
