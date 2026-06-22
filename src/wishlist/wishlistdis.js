import React from 'react'
import Header from '../header'
import Aside from '../aside';

export default function Wishlistdis() {
  return (
    <>
    <Aside/>
    <Header/>
    <div>
        <main id="main" className="main">

    <div className="pagetitle">
      <h1>Welcome To Our Admin Panel.....</h1>
      <nav>
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="homE">Home</a></li>
          <li className="breadcrumb-item active">Product</li>
        </ol>
      </nav>
    </div>

   
      <div className="row">
        <div className="col-lg-12">

          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Product Details</h5>


              
              <table className="table datatable">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Product Name</th>
                    <th scope="col">Product Description</th>
                    <th scope="col">Price</th>
                    <th scope="col">Rating</th>
                    <th scope="col">Product Image</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">1</th>
                    <td>Brandon Jacob</td>
                    <td>Designer</td>
                    <td>28</td>
                    <td>2016-05-25</td>
                    <td>2016-05-25</td>
                  </tr>
                  <tr>
                    <th scope="row">2</th>
                    <td>Bridie Kessler</td>
                    <td>Developer</td>
                    <td>35</td>
                    <td>2014-12-05</td>
                    <td>2016-05-25</td>
                  </tr>
                  <tr>
                    <th scope="row">3</th>
                    <td>Ashleigh Langosh</td>
                    <td>Finance</td>
                    <td>45</td>
                    <td>2011-08-12</td>
                    <td>2016-05-25</td>
                  </tr>
                  <tr>
                    <th scope="row">4</th>
                    <td>Angus Grady</td>
                    <td>HR</td>
                    <td>34</td>
                    <td>2012-06-11</td>
                    <td>2016-05-25</td>
                  </tr>
                  <tr>
                    <th scope="row">5</th>
                    <td>Raheem Lehner</td>
                    <td>Dynamic Division Officer</td>
                    <td>47</td>
                    <td>2011-04-19</td>
                    <td>2016-05-25</td>
                  </tr>
					<tr>
                    <th scope="row">6</th>
                    <td>Raheem Lehner</td>
                    <td>Dynamic Division Officer</td>
                    <td>47</td>
                    <td>2011-04-19</td>
                    <td>2016-05-25</td>
                  </tr>
				  <tr>
                    <th scope="row">7</th>
                    <td>Raheem Lehner</td>
                    <td>Dynamic Division Officer</td>
                    <td>47</td>
                    <td>2011-04-19</td>
                    <td>2016-05-25</td>
                  </tr>
				  <tr>
                    <th scope="row">8</th>
                    <td>Raheem Lehner</td>
                    <td>Dynamic Division Officer</td>
                    <td>47</td>
                    <td>2011-04-19</td>
                    <td>2016-05-25</td>
                  </tr>
                </tbody>
              </table>
    

            </div>
          </div>

        </div>
      </div>


  </main>
    </div>
    </>
  )
}
