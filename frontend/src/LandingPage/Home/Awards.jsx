import React from 'react';
import  largestBroker from'../../assets/images/largestBroker.svg' 
import pressLogos from '../../assets/images/pressLogos.png'
function  Awards() {
    return (
       <div className='container mb-5'>
  <div className='row align-items-center mb-5'>
    {/* Image Column */}
    <div className='col-12 col-md-6 mt-4 mt-md-5 text-center'>
      <img src={largestBroker} alt='largestBroker' className='img-fluid w-75' />
    </div>

    {/* Text Column */}
    <div className='col-12 col-md-6 mt-4 mt-md-0'>
      <h1 className='mt-4 mt-md-5 ps-md-5 fs-2'>Largest stock broker in India</h1>
      <p className="mb-4 ps-md-5 fs-5">
        2+ million Zerodha clients contribute to over 15% of all retail
        order volumes in India daily by trading and investing in:
      </p>

      {/* Lists */}
      <div className='row ps-md-5'>
        <div className='col-6'>
          <ul >
            <li><p>Futures and Options</p></li>
            <li><p>Commodity derivatives</p></li>
            <li><p>Currency derivatives</p></li>
          </ul>
        </div>
        <div className='col-6'>
          <ul >
            <li><p>Stocks & IPOs</p></li>
            <li><p>Direct mutual funds</p></li>
            <li><p>Bonds and Govt. Securities</p></li>
          </ul>
        </div>
      </div>

      {/* Logos */}
      <div className="pt-4 ps-md-5 text-center text-md-start">
        <img src={pressLogos} alt='pressLogos' className='img-fluid w-75' />
      </div>
    </div>
  </div>
</div>

      );
}

export default Awards ;