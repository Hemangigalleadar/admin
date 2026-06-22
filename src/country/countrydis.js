import React from "react";
import Header from '../header'
import Aside from '../aside';

export default function CountryAdmin() {
  const countries = [
    { id: 1, name: "India", code: "IN", status: "Active" },
    { id: 2, name: "United States", code: "US", status: "Active" },
    { id: 3, name: "United Kingdom", code: "GB", status: "Active" },
    { id: 4, name: "Canada", code: "CA", status: "Inactive" },
    { id: 5, name: "Australia", code: "AU", status: "Active" },
  ];

  return (
    <>
    <Aside/>
    <Header/>
    <main id="main" className="main">
      <div className="pagetitle">
        <h1>Country Management</h1>
      </div>

      <section className="section">
        <div className="card">
          <div className="card-body">

            <div className="d-flex justify-content-between align-items-center mt-3 mb-3">
              <h5 className="card-title">Country List</h5>

              <button className="btn btn-primary">
                Add Country
              </button>
            </div>

            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Country Name</th>
                  <th>Country Code</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {countries.map((country) => (
                  <tr key={country.id}>
                    <td>{country.id}</td>
                    <td>{country.name}</td>
                    <td>{country.code}</td>
                    <td>
                      <span
                        className={`badge ${
                          country.status === "Active"
                            ? "bg-success"
                            : "bg-danger"
                        }`}
                      >
                        {country.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-warning btn-sm me-2">
                        Edit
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