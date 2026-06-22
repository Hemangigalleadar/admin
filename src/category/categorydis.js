import React from 'react'

import aside from '../img/aa.webp';
import my from '../img/bb.jpg';
import ur from '../img/cc.jpg';
import user from '../img/dd.webp';
import hand from '../img/ff.webp';
import Header from '../header'
  import Aside from '../aside';


export default function categorydis() {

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
                <a href="home.js">Home</a>
              </li>
              <li className="breadcrumb-item active">Category</li>
            </ol>
          </nav>
        </div>
<div className="container my-5">

  
    <div className="header text-align-right">
        <div>
            <h2 className='mb-3'> Saree Category Management</h2>
            <p className="ml-5">Manage Saree Categories Easily</p>
        </div>

        <button className="btn btn-add">
            + Add New Category
        </button>
    </div>

    
    <div className="row mb-4">
        <div className="col-md-4">
            <div className="stats">
                <h3>5</h3>
                <p>Total Categories</p>
            </div>
        </div>

        <div className="col-md-4">
            <div className="stats">
                <h3>245</h3>
                <p>Total Sarees</p>
            </div>
        </div>

        <div className="col-md-4">
            <div className="stats">
                <h3>10</h3>
                <p>Active Categories</p>
            </div>
        </div>
    </div>

    
    <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
            <input type="text"
                   className="form-control search-box"
                   placeholder="Search Category..." />
        </div>
    </div>


     <div className="row mb-5">

      
        <div className="col-lg-4 col-md-6 ">
            <div className="card category-card">
                <img src={ur} alt='/'
                     className="card-img-top"/>

                <div className="card-body text-center">
                    <span className="badge-custom">Premium</span>

                    <h4 className="mt-3">Banarasi Saree</h4>

                    <p className="text-muted">
                        Traditional silk sarees with rich zari work.
                    </p>

                    <div className="d-flex justify-content-center gap-2">
                        <button className="btn btn-edit">
                            Edit
                        </button>

                        <button className="btn btn-delete">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>

        
        <div className="col-lg-4 col-md-6 mb-4">
            <div className="card category-card">
                <img src={my} alt='/'
                    className="card-img-top"/>

              <div className="card-body text-center">
                   <span className="badge-custom">Best Seller</span>

                   <h4 className="mt-3">Kanjivaram Saree</h4>

                     <p className="text-muted">
                         Luxurious South Indian silk sarees.
                     </p>

             <div className="d-flex justify-content-center gap-2">
                         <button className="btn btn-edit">
                             Edit
                        </button>

                        <button className="btn btn-delete">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>

    
        <div className="col-lg-4 col-md-6 mb-4">
            <div className="card category-card">
        <img src={aside} alt='/'
             className="card-img-top"/> 

                 <div className="card-body text-center">
                     <span className="badge-custom">Daily Wear</span>

                     <h4 className="mt-3">Cotton Saree</h4>

                     <p className="text-muted">
                         Comfortable and elegant everyday sarees.
                     </p>

                     <div className="d-flex justify-content-center gap-2">
                         <button className="btn btn-edit">
                             Edit
                         </button>

                         <button className="btn btn-delete">
                             Delete
                         </button>
                     </div>
                 </div>
             </div>
         </div>

        
         <div className="col-lg-4 col-md-6 mb-4">
             <div className="card category-card">
                 <img src={user} alt='/'
                     className="card-img-top"/> 

                <div className="card-body text-center">
                    <span className="badge-custom">Trending</span>

                    <h4 className="mt-3">Designer Saree</h4>

                    <p className="text-muted">
                        Modern and fashionable designer collection.
                    </p>

                    <div className="d-flex justify-content-center gap-2">
                        <button className="btn btn-edit">
                            Edit
                        </button>

                        <button className="btn btn-delete">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>

    <br/>
    <br/>
        
         <div className="col-lg-4 col-md-6 mb-4">
             <div className="card category-card">
                 <img src={hand} alt='/'
                     className="card-img-top"/> 

                <div className="card-body text-center">
                    <span className="badge-custom">Delicate</span>

                    <h4 className="mt-3">Handloom Saree</h4>

                    <p className="text-muted">
                        Modern and fashionable designer collection.
                    </p>

                    <div className="d-flex justify-content-center gap-2">
                        <button className="btn btn-edit">
                            Edit
                        </button>

                        <button className="btn btn-delete">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>



    </div>

</div>

</main>
</>

  )
}








