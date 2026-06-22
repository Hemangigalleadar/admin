import React from "react";

export default function contact() {
  return (
    <>
      <main id="main" className="main">
        <div className="pagetitle">
          <h1>Contact</h1>
          <nav>
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="indexx.js">Home</a>
              </li>
              <li className="breadcrumb-item active">Contact</li>
            </ol>
          </nav>
        </div>

        <section className="section contact">
          <div className="col-lg-12">
            <div className="row">
              <div className="col-12">
                <div className="card top-selling overflow-auto">
                  <div className="card-body pb-0">
                    <h5 className="card-title">Contact Form</h5>

                    <div className="col-xl-6">
                      <div className="card p-4">
                        <form
                          action="forms/contact.php"
                          method="post"
                          className="php-email-form"
                        >
                          <div className="row gy-4">
                            <div className="col-md-12">
                              <input
                                type="text"
                                className="form-control"
                                name="name"
                                placeholder="Your Name"
                                required
                              />
                            </div>

                            <div className="col-md-6">
                              <input
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="Your Contact Number"
                                required
                              />
                            </div>

                            <div className="col-md-6 ">
                              <input
                                type="email"
                                className="form-control"
                                name="email"
                                placeholder="Your Email"
                                required
                              />
                            </div>

                            <div className="col-md-12">
                              <input
                                type="text"
                                className="form-control"
                                name="address"
                                placeholder="Address"
                                required
                              />
                            </div>

                            <div className="col-md-12">
                              <textarea
                                className="form-control"
                                name="message"
                                rows="6"
                                placeholder="Message"
                                required
                              ></textarea>
                            </div>

                            <div className="col-md-12 text-center">
                              <div className="loading">Loading</div>
                              <div className="error-message"></div>
                              <div className="sent-message">
                                Your message has been sent. Thank you!
                              </div>

                              <button type="submit">Send Message</button>
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
