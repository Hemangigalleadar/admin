import React from 'react'

export default function aside() {
  return (
    <div>
      <aside id="sidebar" className="sidebar">

    <ul className="sidebar-nav" id="sidebar-nav">

      <li className="nav-item">
        <a className="nav-link " href="/indexx">
          <i className="bi bi-grid"></i>
          <span>Dashboard</span>
        </a>
      </li>

      <li className="nav-item">
        <a className="nav-link collapsed" data-bs-target="#components-nav" data-bs-toggle="collapse" href="product">
          <i className="bi bi-menu-button-wide"></i><span>Product</span><i className="bi bi-chevron-down ms-auto"></i>
        </a>
        <ul id="components-nav" className="nav-content collapse " data-bs-parent="#sidebar-nav">
          <li>
            <a href="/Product">
              <i className="bi bi-circle"></i><span>Add New Product</span>
            </a>
          </li>
          <li>
            <a href="/productdis">
              <i className="bi bi-circle"></i><span>Display Product</span>
            </a>
          </li>
          
         
        </ul>
      </li>
      
       <li className="nav-item">
        <a className="nav-link collapsed" data-bs-target="#category-nav" data-bs-toggle="collapse" href="category">
          <i className="bi bi-menu-button-fill"></i><span>Category</span><i className="bi bi-chevron-down ms-auto"></i>
        </a>
        <ul id="category-nav" className="nav-content collapse " data-bs-parent="#sidebar-nav">
          <li>
            <a href="/category">
              <i className="bi bi-circle"></i><span>Add New Category</span>
            </a>
          </li>
          <li>
            <a href="/categorydis">
              <i className="bi bi-circle"></i><span>Display Category</span>
            </a>
          </li>
          
         
        </ul>
      </li>

      <li className="nav-item">
        <a className="nav-link collapsed" data-bs-target="#subcategory-nav" data-bs-toggle="collapse" href="subcategory">
          <i className="bi bi-menu-button-wide-fill"></i><span>SubCategory</span><i className="bi bi-chevron-down ms-auto"></i>
        </a>
        <ul id="subcategory-nav" className="nav-content collapse " data-bs-parent="#sidebar-nav">
          <li>
            <a href="/subcategory">
              <i className="bi bi-circle"></i><span>Add New Sub Category</span>
            </a>
          </li>
          <li>
            <a href="/subcategorydis">
              <i className="bi bi-circle"></i><span>Display Sub Category</span>
            </a>
          </li>
          
         
        </ul>
      </li>
    
      
         <li className="nav-item">
        <a className="nav-link collapsed" data-bs-target="#addtocart-nav" data-bs-toggle="collapse" href="addtocart">
          <i className="bi bi-cart-dash-fill"></i><span>Add to Cart</span><i className="bi bi-chevron-down ms-auto"></i>
        </a>
        <ul id="addtocart-nav" className="nav-content collapse " data-bs-parent="#sidebar-nav">
          <li>
            <a href="/addtocart">
              <i className="bi bi-circle"></i><span>Add Product To Cart</span>
            </a>
          </li>
          <li>
            <a href="/addtocartdis">
              <i className="bi bi-circle"></i><span>Display Cart Products</span>
            </a>
          </li>
          
         
        </ul>
      </li>

       <li className="nav-item">
        <a className="nav-link collapsed" data-bs-target="#country-nav" data-bs-toggle="collapse" href="country">
          <i className=" ri-shopping-bag-fill"></i><span>country</span><i className="bi bi-chevron-down ms-auto"></i>
        </a>
        <ul id="country-nav" className="nav-content collapse " data-bs-parent="#sidebar-nav">
          <li>
            <a href="/country">
              <i className="bi bi-circle"></i><span>country</span>
            </a>
          </li>
          <li>
            <a href="/countrydis">
              <i className="bi bi-circle"></i><span>display country</span>
            </a>
          </li>
          
         
        </ul>
      </li>
    

      

      <li className="nav-item">
        <a className="nav-link collapsed" data-bs-target="#order-nav" data-bs-toggle="collapse" href="order">
          <i className=" ri-shopping-bag-fill"></i><span>Order</span><i className="bi bi-chevron-down ms-auto"></i>
        </a>
        <ul id="order-nav" className="nav-content collapse " data-bs-parent="#sidebar-nav">
          <li>
            <a href="/order">
              <i className="bi bi-circle"></i><span>Order Product</span>
            </a>
          </li>
          <li>
            <a href="/orderdis">
              <i className="bi bi-circle"></i><span>order completed</span>
            </a>
          </li>
          
         
        </ul>
      </li>
    

      <li className="nav-item">
        <a className="nav-link collapsed" data-bs-target="#review-nav" data-bs-toggle="collapse" href="review">
          <i className=" ri-star-half-line"></i><span>Review</span><i className="bi bi-chevron-down ms-auto"></i>
        </a>
        <ul id="review-nav" className="nav-content collapse " data-bs-parent="#sidebar-nav">
          <li>
            <a href="/review">
              <i className="bi bi-circle"></i><span>Add Review</span>
            </a>
          </li>
          <li>
            <a href="/reviewdis">
              <i className="bi bi-circle"></i><span>Display Review</span>
            </a>
          </li>
          

        </ul>
      </li>
      
      {/* <li className="nav-item">
        <a className="nav-link collapsed" data-bs-target="#testimonial-nav" data-bs-toggle="collapse" href="testi">
          <i className="ri-user-2-fill"></i><span>Testimonial</span><i className="bi bi-chevron-down ms-auto"></i>
        </a>
        <ul id="testimonial-nav" className="nav-content collapse " data-bs-parent="#sidebar-nav">
          <li>
            <a href="module/Testimonial/testimonial.js">
              <i className="bi bi-circle"></i><span>Add Testimonial</span>
            </a>
          </li>
          <li>
            <a href="module/Testimonial/testimonial_dis.js">
              <i className="bi bi-circle"></i><span>Display Testimonial</span>
            </a>
          </li>
          
         
        </ul>
      </li> */}
x
      <li className="nav-item">
        <a className="nav-link " href="/contact">
          <i className="bi bi-envelope"></i><span>Contact Us</span>
        </a>
      </li>

    </ul>

  </aside>
    </div>
  )
}
