import React from 'react';
import logo from '../../src/assets/images/logo.svg'
import {Link} from 'react-router-dom';
 
function Navbar() {
    return ( 
        <div >
            <nav class="navbar navbar-expand-lg bg-body-white border-bottom " >
  <div class="container">
    <Link class="navbar-brand" to='/'><img src={logo}  style={{width:"35%"}}/></Link>
    <button 
      class="navbar-toggler" 
      type="button" 
      data-bs-toggle="collapse" 
      data-bs-target="#navbarSupportedContent" 
      aria-controls="navbarSupportedContent" 
      aria-expanded="false" 
      aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
      

      <form class="d-flex" role="search">
       <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        
        <li class="nav-item pe-2">
          <Link class="nav-link " aria-current="page" to='/signup'>Sign up</Link>
        </li>
           <li class="nav-item pe-2">
          <Link class="nav-link " aria-current="page" to='/about'>About</Link>
        </li>
        <li class="nav-item pe-2">
          <Link class="nav-link " aria-current="page" to='/products'>Products</Link>
        </li><li class="nav-item pe-2">
          <Link class="nav-link " aria-current="page" to='/pricing'>Pricing</Link>
        </li>
        <li class="nav-item pe-5">
          <Link class="nav-link  pe-5" aria-current="page" to='/support'>Support</Link>
        </li>
        

      </ul>
      </form>

    </div>
  </div>
</nav>

        </div>
     );
}

export default Navbar;