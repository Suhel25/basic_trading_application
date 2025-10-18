import React from 'react';
import homeHero from '../../assets/images/homeHero.png'
function Hero() {
    return (
    <div className='container py-5 mb-5'>
  <div className='row justify-content-center text-center'>
    <div className='col-12 col-md-8'>
      <img src={homeHero} alt='Hero Banner' className='img-fluid mb-3' />
      <h1 className='mt-3 fs-2'>Invest in everything</h1>
      <p className='fs-5'>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
      <button className='btn btn-primary btn-lg px-4 mt-3'>
        Sign up for free
      </button>
    </div>
  </div>
</div>

  );
}

export default Hero;