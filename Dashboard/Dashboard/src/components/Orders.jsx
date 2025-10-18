import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useState,useEffect } from "react";

const Orders = () => {
  const [allOrders,setallOrders]=useState([]);
  useEffect(()=>{
    axios.get("http://localhost:3005/allOrders").then((res)=>{
      setallOrders(res.data);
      console.log(res.data);
    })
  },[])



  return (
    <>
    <h1>Orders({allOrders.length})</h1>
    <div className="order-table">
      <table>
        <tr>
          <th>name</th>
          <th>qty</th>
          <th>price</th>
          <th>mode</th>

        </tr>
        {allOrders.map((order,index)=>{
          return(
          <tr>
            <td>{order.name}</td>
            <td>{order.qty}</td>
            <td>{order.price}</td>
            <td className={order.mode}>{order.mode}</td>
          </tr>
          )
        })}
      </table>
          
    </div>
    </>
    
    
  );
};

export default Orders;