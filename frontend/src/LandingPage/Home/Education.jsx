import React from "react";
import education from "../../assets/images/education.svg";
function Eduaction() {
  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-6">
          <img src={education} alt="eduaction" />
        </div>
        <div className="col-6 py-5 ps-3 ">
          <h1>Free and open market education</h1>
          <p>
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="">
            Varsity<i class="fa fa-arrow-right" aria-hidden="true"></i>{" "}
          </a>
          <p>
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="">
            TradingQ&A<i class="fa fa-arrow-right" aria-hidden="true"></i>{" "}
          </a>
        </div>
      </div>
    </div>
  );
}

export default Eduaction;
