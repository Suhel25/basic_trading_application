import React from "react";
import { useState,useEffect } from "react";
import { holdings } from "../data/data";
import axios from "axios";
const Holdings = () => {
  const[allHoldings,setallHoldings]=useState([]);
  useEffect(()=>{
    axios.get("http://localhost:3005/allHoldings").then((res)=>{
      setallHoldings(res.data);
    })
      
    
  },[])
  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Net chg.</th>
            <th>Day chg.</th>
          </tr>
          
            {allHoldings.map((stock,index)=>{
              const currentvalue=stock.price*stock.qty;
              const isprofit=currentvalue-stock.avg*stock.qty;
              const profitclass=isprofit>0 ? "profit":"loss";
              const dayclass=stock.isLoss ? "loss":"profit";
              return(
                <tr key={index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{currentvalue.toFixed(2)}</td>
                  <td className={profitclass}>{isprofit.toFixed(2)}</td>
                  <td className={profitclass}>{stock.net}</td>
                  <td className={dayclass}>{stock.day}</td>
                </tr>
              )
            })}
         
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            29,875.<span>55</span>{" "}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            31,428.<span>95</span>{" "}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5>1,553.40 (+5.20%)</h5>
          <p>P&L</p>
        </div>
      </div>
    </>
  );
};

export default Holdings;