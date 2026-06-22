import React from 'react'

import Header from '../header'
import Aside from '../aside';


export default function subcategory() {

  
  return (
    <>
      <Header/>
      <Aside/>
    <div>
      <main id="main" className="main">
        <div className="pagetitle">
          <h1>Welcome To Our Admin Panel.....</h1>
          <nav>
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="home.js">Home</a>
              </li>
              <li className="breadcrumb-item active">subcategory</li>
            </ol>
          </nav>
        </div>
        <section className="section dashboard">
        <div className="row">
          <div className="col-lg-12">
            <div className="row">
              <div className="col-12">
                <div className="card top-selling overflow-auto">
                  <div className="filter">
                    <a className="icon" href="/" data-bs-toggle="dropdown">
                      <i className="bi bi-three-dots"></i>
                    </a>
                    <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                      <li className="dropdown-header text-start">
                        <h6>Filter</h6>
                      </li>

                      <li>
                        <a className="dropdown-item" href="/">
                          Today
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="/">
                          This Month
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="/">
                          This Year
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="card-body pb-0">
                    <h5 className="card-title">
                      Add subcategory<span>| subcategory</span>
                    </h5>
                        <section class="section">
                    <div className="row">
                      <div className="col-lg-12">
                        <div className="card">
                          <div className="card-body">
                            <h5 className="card-title">Add Products To subcategory</h5>

                            <form>
                              <div className="row mb-3">
                                <label
                                  for="inputText"
                                  className="col-sm-2 col-form-label"
                                >
                                  Product Name
                                </label>
                                <div classNameName="col-sm-10">
                                  <input type="text" className="form-control" />
                                </div>
                              </div>

                              <div className="row mb-3">
                                <label
                                  for="inputPassword"
                                  className="col-sm-2 col-form-label"
                                >
                                  Product Description
                                </label>
                                <div classNameName="col-sm-3">
                                  <textarea
                                    className="form-control"
                                    style={{height: "100px"}}
                                  ></textarea>
                                </div>
                              </div>

                              <div className="row mb-3">
                                <div className="col-sm-10">
                                  <button
                                    type="submit"
                                    className="btn btn-primary"
                                  >
                                    Submit Form
                                  </button>
                                </div>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </section>
      </main>
    </div>
    </>
  )
}
