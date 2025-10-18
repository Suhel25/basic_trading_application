import React from 'react';
import ecosystem from '../../assets/images/ecosystem.png'
function Stats() {
    return ( 
      <div className='container '>
    <div className='row align-items-center px-3 px-md-5'>
        <div className='col-12 col-md-6 p-3 p-md-5'>
            <h1 className='fs-2 my-3 py-2'>Trust with confidence</h1>
            <h2 className='fs-4 my-3'>Customer-first always</h2>
            <p className='text-muted'>
                That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments and contribute to 15% of daily retail exchange volumes in India.
            </p>

            <h2 className='fs-4 my-3'>No spam or gimmicks</h2>
            <p className='text-muted'>
                No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.
            </p>

            <h2 className='fs-4 my-3'>The Zerodha universe</h2>
            <p className='text-muted'>
                Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.
            </p>

            <h2 className='fs-4 my-3'>Do better with money</h2>
            <p className='text-muted'>
                With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.
            </p>
        </div>

        <div className='col-12 col-md-6 p-3 p-md-5'>
            <img src={ecosystem} alt='ecosystem' className='img-fluid w-100 rounded shadow-sm\' />
        </div>
    </div>
</div>

    );
}

export default Stats;