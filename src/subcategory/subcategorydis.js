import React from 'react'
import bana from '../img/gg.webp';
import silk from '../img/hh.webp';
import cotton from '../img/jj.webp';
import des from '../img/ll.webp';
import wed from '../img/kk.webp';
import party from '../img/ii.webp';
import Header from '../header'
import Aside from '../aside';

export default function Subcategorydis() {
   const subCategories = [
    {
      id: 1,
      name: "Banarasi Saree",
      image: bana,
    },
    {
      id: 2,
      name: "Silk Saree",
      image: silk,
    },
    {
      id: 3,
      name: "Cotton Saree",
      image: cotton,
    },
    {
      id: 4,
      name: "Designer Saree",
      image: des,
    },
    {
      id: 5,
      name: "Wedding Saree",
      image: wed,
    },
    {
      id: 6,
      name: "Party Wear Saree",
      image: party,
    },
  ];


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
          <li className="breadcrumb-item"><a href="../../home.js">Home</a></li>
          <li className="breadcrumb-item active">subcategory</li>
        </ol>
      </nav>
    </div>

   
      <div className="row">
        <div className="col-lg-12">

          <div className="card">
            <div className="card-body">
              <h5 className="card-title">subcategory Details</h5>

  
    <div className="container my-5">
      

      <div className="row">
        {subCategories.map((item) => (
          <div className="col-md-4 mb-4" key={item.id}>
            <div className="card shadow">
             
              <img src={item.image} className="card-img-top"
                alt={item.name} style={{ height: "300px", objectFit: "cover" }}
/>
              <div className="card-body text-center">
                <h5>{item.name}</h5>
                <button className="btn btn-warning">
                  View Collection
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  

            </div>
          </div>

        </div>
      </div>


  </main>
    </div>
    </>
  )
}
