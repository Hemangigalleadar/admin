import React from "react";
import Header from '../header'
import Aside from '../aside';

export default function CustomerReview() {
  const reviews = [
    {
      id: 1,
      customer: "Priya Patel",
      rating: 5,
      message:
        "Excellent Banarasi Saree. Fabric quality is amazing and delivery was very fast.",
      date: "15-06-2026",
    },
    {
      id: 2,
      customer: "Neha Shah",
      rating: 4,
      message:
        "Beautiful Silk Saree. Color and design are exactly as shown in the picture.",
      date: "14-06-2026",
    },
    {
      id: 3,
      customer: "Riya Desai",
      rating: 5,
      message:
        "Loved the Designer Saree. Perfect for wedding functions.",
      date: "13-06-2026",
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
        <div className="row">
          {reviews.map((review) => (
            <div className="col-md-6 mb-4" key={review.id}>
              <div className="card shadow border-0">
                <div className="card-body">
                  <h5 className="card-title">
                    {review.customer}
                  </h5>

                  <p className="text-warning fs-5">
                    {"⭐".repeat(review.rating)}
                  </p>

                  <p>{review.message}</p>

                  <small className="text-muted">
                    {review.date}
                  </small>

                  <div className="mt-3">
                    <button className="btn btn-success btn-sm me-2">
                      Approve
                    </button>

                    <button className="btn btn-danger btn-sm">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
    </>
  );
}