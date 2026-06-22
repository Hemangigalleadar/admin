import React from 'react'
import bana from "../img/gg.webp";
import silk from "../img/hh.webp";
import cotton from "../img/jj.webp"

export default function Addtocartdis() {

  const cartItems = [
    {
      id: 1,
      name: "Banarasi Saree",
      price: 2500,
      quantity: 1,
      image: bana,
    },
    {
      id: 2,
      name: "Silk Saree",
      price: 3200,
      quantity: 2,
      image: silk,
    },
    {
      id: 3,
      name: "Cotton Saree",
      price: 1800,
      quantity: 1,
      image: cotton,
    },
  ];

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
 
    <main className="container mt-5">
      <h2 className="text-center mb-4">🛒 My Shopping Cart</h2>

      <div className="table-responsive">
        <table className="table table-bordered table-hover text-center">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Saree Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Sub Total</th>
            </tr>
          </thead>

          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>

                <td>
                  <img
                    src={item.image}
                    alt={item.name}
                    width="80"
                    height="100"
                    style={{ objectFit: "cover" }}
                  />
                </td>

                <td>{item.name}</td>

                <td>₹ {item.price}</td>

                <td>{item.quantity}</td>

                <td>₹ {item.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card mt-4 shadow">
        <div className="card-body">
          <h4 className="text-end">
            Total Amount :
            <span className="text-success ms-2">
              ₹ {totalAmount}
            </span>
          </h4>

          <div className="text-end mt-3">
            <button className="btn btn-warning me-2">
              Continue Shopping
            </button>

            <button className="btn btn-success">
              Checkout
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
    

  