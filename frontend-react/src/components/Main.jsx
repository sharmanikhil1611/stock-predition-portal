import React from 'react'
import Header from './Header'
import Footer from './Footer'
import Button from './Button' 

const Main = () => {
  return (
    <>

        <div className='container'>
            <div className='p-5 text-center bg-light-dark rounded'>
                <h1 className='text-light'>Stock Prediction Portal</h1>
                <p className='text-light lead'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore alias optio fugit et expedita id molestias corporis culpa ab maiores accusantium repellendus minima, eveniet reiciendis iure natus omnis, distinctio explicabo!</p>
                <Button text="Explore Now" class="btn-info" url="/dashboard" />
            </div>
        </div>

    </>
  )
}

export default Main
