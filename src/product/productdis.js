import React from 'react'
import Header from '../header'
import Aside from '../aside';




export default function productdis() {
  return (
    <>
     <Header/>
    <Aside/>
    <div>
       <main id="main" class="main">

    <div class="pagetitle">
      <h1>Data Tables</h1>
      <nav>
        <ol class="breadcrumb">
          <li class="breadcrumb-item"><a href="index.html">Home</a></li>
          <li class="breadcrumb-item">Tables</li>
          <li class="breadcrumb-item active">Data</li>
        </ol>
      </nav>
    </div>

    <section class="section">
      <div class="row">
        <div class="col-lg-12">

          <div class="card">
            <div class="card-body">
              <h5 class="card-title">Datatables</h5>
             

              
              <table class="table datatable">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Name</th>
                    <th scope="col">material</th>
                    <th scope="col">price</th>
                    
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">1</th>
                    <td>Brandon Jacob</td>
                    <td>Designer</td>
                    <td>2800</td>
                    
                  </tr>
                  <tr>
                    <th scope="row">2</th>
                    <td>Bridie Kessler</td>
                    <td>wedding</td>
                    <td>5000</td>
                   
                  </tr>
                  <tr>
                    <th scope="row">3</th>
                    <td>Ashleigh Langosh</td>
                    <td>cotton</td>
                    <td>1000</td>
                    
                  </tr>
                  
                  <tr>
                    <th scope="row">5</th>
                    <td>Raheem Lehner</td>
                    <td>kanjivaram</td>
                    <td>4700</td>
                
                  </tr>
					<tr>
                    <th scope="row">5</th>
                    <td>Raheem Lehner</td>
                    <td>regular</td>
                    <td>700</td>
                  
                  </tr>
				  <tr>
                    <th scope="row">5</th>
                    <td>Raheem Lehner</td>
                    <td>silk</td>
                    <td>4700</td>
                    
                  </tr>
				  <tr>
                    <th scope="row">5</th>
                    <td>Raheem Lehner</td>
                    <td>pattoda</td>
                    <td>3500</td>
             
             
                  </tr>
                </tbody>
              </table>
              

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
