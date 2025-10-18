import React, { Component } from 'react';
import nithin from './../../assets/images/nithinKamath.jpg'
function People() {
    return ( 
        <div className='container'>
            <div className='row mt-5'>
                <h1 className='text-center fs-1'>People</h1>
            </div>
            <div className='row mt-5'>
                <div className='col text-center mt-5'>
                    <img src={nithin} style={{borderRadius:"100%",width:"40%"}}/>
                    <p className='pt-4 fs-4'>Nithin Kamath</p>
                    <p className='p'> Founder,CEO</p>

                </div>
                <div className='col  mt-5 me-5 pe-5'>
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

<p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

<p>Playing basketball is his zen.</p>

<p>Connect on <a target="_blank" href="https://nithinkamath.me/" title="Homepage" style={{textDecoration:"none"}}>Homepage</a> / <a target="_blank" href="https://tradingqna.com/u/nithin/summary" title="TradingQnA" style={{textDecoration:"none"}}>TradingQnA</a> / <a target="_blank" href="https://twitter.com/Nithin0dha" style={{textDecoration:"none"}}>Twitter</a></p>
                    
                </div>
            </div>
        </div>
     );
}

export default People;