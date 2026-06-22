
import React from "react";

import Header from '../header'
import Aside from '../aside';

export default function OrderDisplay() {
  const orders = [
    {
      id: 1001,
      customer: "Priya Patel",
      product: "Banarasi Saree",
      quantity: 2,
      amount: 5000,
      payment: "Online",
      status: "Delivered",
      date: "15-06-2026",
    },
    {
      id: 1002,
      customer: "Neha Shah",
      product: "Silk Saree",
      quantity: 1,
      amount: 3200,
      payment: "COD",
      status: "Pending",
      date: "14-06-2026",
    },
    {
      id: 1003,
      customer: "Riya Desai",
      product: "Designer Saree",
      quantity: 3,
      amount: 12000,
      payment: "Online",
      status: "Shipped",
      date: "13-06-2026",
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

      {/* Dashboard Cards */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h5>Total Orders</h5>
              <h2>150</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5>Delivered Orders</h5>
              <h2>120</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-warning text-dark">
            <div className="card-body">
              <h5>Pending Orders</h5>
              <h2>30</h2>
            </div>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="card shadow">
          <div className="card-body">
            <h5 className="card-title">
              Customer Order Details
            </h5>

            <div className="table-responsive">
              <table className="table table-bordered table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>Order ID</th>
                    <th>Customer Name</th>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.customer}</td>
                      <td>{order.product}</td>
                      <td>{order.quantity}</td>
                      <td>₹{order.amount}</td>
                      <td>{order.payment}</td>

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

                      <td>{order.date}</td>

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