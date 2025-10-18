import React from 'react';

function Pricing() {
    return ( 
        <div className='container my-5'>
            <div className='row align-items-center'>

                {/* Text Section */}
                <div className='col-5  ps-5'>
                    <h1 className='pb-3 fs-2 ps-5'>Unbeatable pricing</h1>
                    <p className='text-muted ps-5'>
                        We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.
                    </p>
                </div>

          
                <div className='col-5 offset-2'> 
                    <div className='row text-center '>
                        <div className='col border py-3 '>
                            <h1 className='display-4 fw-semibold'>₹0</h1>
                            <p>Free equity delivery and direct mutual funds</p>
                        </div>
                        <div className='col border py-3'>
                            <h1 className='display-4 fw-semibold '>₹20</h1>
                            <p className=''>Intraday and F&O</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Pricing;
