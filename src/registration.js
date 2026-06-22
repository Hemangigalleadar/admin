import React from 'react'

export default function Registration() {
  return (
   

  <main>
    <div className="container">

      <section className="section register min-vh-100 d-flex flex-column align-items-center justify-content-center py-4">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6 d-flex flex-column align-items-center justify-content-center">

              <div className="d-flex justify-content-center py-4">
                <a href="index.html" className="logo d-flex align-items-center w-auto">
                  {/* <img src={} alt=""> */}
                  <span className="d-none d-lg-block">DEMO</span>
                </a>
              </div>

              <div className="card mb-3">

                <div className="card-body">

                  <div className="pt-4 pb-2">
                    <h5 className="card-title text-center pb-0 fs-4">Create an Account</h5>
                    <p className="text-center small">Enter your personal details to create account</p>
                  </div>

                  <form className="row g-3 needs-validation" novalidate>
                    
                    <div className="col-12">
                      <label for="yourUsername" className="form-label">Username</label>
                      <div className="input-group has-validation">
                        <span className="input-group-text" id="inputGroupPrepend">@</span>
                        <input type="text" name="username" className="form-control" id="yourUsername" required/>
                        <div className="invalid-feedback">Please choose a username.</div>
                      </div>
                    </div>

                    <div className="col-12">
                      <label for="yourPassword" className="form-label">Password</label>
                      <input type="password" name="password" className="form-control" id="yourPassword" required/>
                      <div className="invalid-feedback">Please enter your password!</div>
                    </div>

                    <div className="col-12">
                      <label for="yourContact" className="form-label">Your Contact Number</label>
                      <input type="text" name="contact" className="form-control" id="yourContact" required/>
                      <div className="invalid-feedback">Please enter a valid Email adddress!</div>
                    </div>


                    <div className="col-12">
                      <label for="yourImage" className="form-label">Your Image</label>
                      <input type="file" className="form-control"/>
                      <div className="invalid-feedback">Please choose Image!</div>
                    </div>

                    <div className="col-12">
                      <label for="yourEmail" className="form-label">Your Email</label>
                      <input type="email" name="email" className="form-control" id="yourEmail" required/>
                      <div className="invalid-feedback">Please enter a valid Email adddress!</div>
                    </div>

                    <div className="col-12">
                      <label for="yourAddress" className="form-label">Address</label>
                      <textarea name="address" className="form-control" id="yourAddress" required></textarea>     
                      <div className="invalid-feedback">Please enter your password!</div>
                    </div>


                    <div className="col-12">
                      <div className="form-check">
                        <input className="form-check-input" name="terms" type="checkbox" value="" id="acceptTerms" required/>
                        <label className="form-check-label" for="acceptTerms">I agree and accept the <a href="/">terms and conditions</a></label>
                        <div className="invalid-feedback">You must agree before submitting.</div>
                      </div>
                    </div>
                    <div className="col-12">
                      <button className="btn btn-primary w-100" type="submit">Create Account</button>
                    </div>
                    <div className="col-12">
                      <p className="small mb-0">Already have an account? <a href="pages-login.html">Log in</a></p>
                    </div>
                  </form>

                </div>
              </div>

              <div className="credits">
              
                Designed by <a href="https://bootstrapmade.com/">Hemangi Galledar</a>
              </div>

            </div>
          </div>
        </div>

      </section>

    </div>
  </main>
  );
}
