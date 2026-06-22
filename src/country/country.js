 import React from "react";
 import Header from '../header'
 import Aside from '../aside';

export default function Country() {
  return (
    <>
    <Aside/>
    <Header/>
    <main id="main" className="main">
      <div className="pagetitle">
          <h1>Welcome To Our Admin Panel.....</h1>
          <nav>
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/home">Home</a>
              </li>
              <li className="breadcrumb-item active">Add to Country</li>
            </ol>
          </nav>
        </div>
    <div className="container mt-4">
      <div className="mb-3">
        <label className="form-label">Country</label>

        <input
          type="text"
          className="form-control"
          list="countryList"
          placeholder="Type Country Name"
        />

        <datalist id="countryList">
          <option value="India" />
          <option value="United States" />
          <option value="Canada" />
          <option value="Australia" />
          <option value="United Kingdom" />
          <option value="Germany" />
          <option value="France" />
          <option value="Japan" />
        </datalist>
      </div>
    </div>

    <div className="mb-3">
  <label className="form-label">State</label>

  <input
    type="text"
    className="form-control"
    list="stateList"
    placeholder="Type State Name"
  />

  <datalist id="stateList">
    <option value="Gujarat" />
    <option value="Maharashtra" />
    <option value="Rajasthan" />
    <option value="Punjab" />
    <option value="Tamil Nadu" />
    <option value="Karnataka" />
    <option value="Madhya Pradesh" />
    <option value="Uttar Pradesh" />
  </datalist>
</div>
    </main>
    </>
  );
}
  