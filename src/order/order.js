import React from 'react'

import Header from '../header'
import Aside from '../aside';
    

export default function Order() {
   const orders = [
    {
      id: 101,
      customer: "Priya Patel",
      product: "Banarasi Saree",
      qty: 2,
      total: 5000,
      date: "15-06-2026",
      status: "Pending",
    },
    {
      id: 102,
      customer: "Neha Shah",
      product: "Silk Saree",
      qty: 1,
      total: 3500,
      date: "15-06-2026",
      status: "Shipped",
    },
    {
      id: 103,
      customer: "Riya Desai",
      product: "Designer Saree",
      qty: 3,
      total: 12000,
      date: "16-06-2026",
      status: "Delivered",
    },
  ];
  return (
    <>
 <Header/>
<Aside/>

 <main id="main" className="main">
      <div className="pagetitle">
        <h1>Order Management</h1>

        <nav>
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="/home">Home</a>
            </li>
            <li className="breadcrumb-item active">
              Orders
            </li>
          </ol>
        </nav>
      </div>

      <section className="section dashboard">
        <div className="card shadow">
          <div className="card-body">

            <h5 className="card-title">
              Customer Orders
            </h5>

            <div className="table-responsive">
              <table className="table table-bordered table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>Order ID</th>
                    <th>Customer Name</th>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Total Amount</th>
                    <th>Order Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.customer}</td>
                      <td>{order.product}</td>
                      <td>{order.qty}</td>
                      <td>₹{order.total}</td>
                      <td>{order.date}</td>

                      <td>
                        <span
                          className={
                            order.status === "Delivered"
                              ? "badge bg-success"
                              : order.status === "Shipped"
                              ? "badge bg-info"
                              : "badge bg-warning text-dark"
                          }
                        >
                          {order.status}
                        </span>
                      </td>

                      <td>
                        <button className="btn btn-primary btn-sm me-2">
                          View
                        </button>

                        <button className="btn btn-danger btn-sm">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>
        </div>
      </section>
    </main>
    </>
  );
}