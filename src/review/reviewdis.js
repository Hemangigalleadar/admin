  import React from "react";
  import Header from '../header'
  import Aside from '../aside';

export default function ReviewDisplay() {
  const reviews = [
    {
      id: 1,
      customer: "Priya Patel",
      saree: "Banarasi Silk Saree",
      rating: 5,
      review:
        "Excellent quality saree. Fabric is very soft and delivery was on time.",
      date: "15-06-2026",
      status: "Approved",
    },
    {
      id: 2,
      customer: "Neha Shah",
      saree: "Kanjivaram Saree",
      rating: 4,
      review:
        "Beautiful design and color. Worth the price.",
      date: "14-06-2026",
      status: "Pending",
    },
    {
      id: 3,
      customer: "Riya Desai",
      saree: "Designer Party Wear Saree",
      rating: 5,
      review:
        "Amazing saree. Received many compliments at the event.",
      date: "13-06-2026",
      status: "Approved",
    },
  ];

  return (
    <>
    <Header/>
    <Aside/>
    <main id="main" className="main">
      <div className="pagetitle">
        <h1>Customer Reviews</h1>
      </div>

      <section className="section">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title">Review Management</h5>

            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Customer Name</th>
                  <th>Saree Name</th>
                  <th>Rating</th>
                  <th>Review</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {reviews.map((review) => (
                  <tr key={review.id}>
                    <td>{review.id}</td>
                    <td>{review.customer}</td>
                    <td>{review.saree}</td>
                    <td>
                      <span className="text-warning">
                        {"★".repeat(review.rating)}
                      </span>
                    </td>
                    <td>{review.review}</td>
                    <td>{review.date}</td>
                    <td>
                      <span
                        className={`badge ${
                          review.status === "Approved"
                            ? "bg-success"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {review.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-success btn-sm me-2">
                        Approve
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
      </section>
    </main>
    </>
  );
}