import React from 'react'
import Header from './header'
import Aside from './aside';

export default function Home() {
  return (
    <>
    <Header/>
    <Aside/>
      
  <main id="main" className="main">

    <div className="pagetitle">
      <h1>Welcome To Our Admin Panel.....</h1>
      <nav>
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/home">Home</a></li>
          
        </ol>
      </nav>
    </div>

    <section className="section dashboard">
      
        <div className="col-lg-12">
          <div className="row">
            
            <div className="col-12">
              <div className="card top-selling overflow-auto">

                <div className="card-body pb-0">
                  <h5 className="card-title">Saree Details</h5>

                  
                </div>

              </div>
            </div>

          </div>
        </div>
        <div className="col-lg-4">


      </div>
    </section>

  </main>
  </>
  )
}
