
import './App.css';
 import './css/kapda.css'



import { Route, Routes } from 'react-router-dom';
import Addtocart from './addtocart/addtocart';
import Addtocartdis from './addtocart/addtocartdis';
import Category from './category/category';
import Categorydis from './category/categorydis';
import Country from './country/country';
import Countrydis from './country/countrydis';
import Order from './order/order';
import Orderdis from './order/orderdis';
import Product from './product/product';
import Productdis from './product/productdis';
import Review from './review/review';
import Reviewdis from './review/reviewdis';
import Subcategory from './subcategory/subcategory';
import Subcategorydis from './subcategory/subcategorydis';
import Wishlist from './wishlist/wishlist';
import Wishlistdis from './wishlist/wishlistdis';
import Contact from './contact';
import Home from './home';
import Indexx from './indexx';
import Registration from './registration';


function App() {
  return (
    <>
 
 
  
<Routes>
  <Route  path="/addtocart" element={<Addtocart/>}></Route>
  <Route  path="/addtocartdis" element={<Addtocartdis/>}></Route>
  <Route  path="/Category" element={<Category/>}></Route>
  <Route  path="/Categorydis" element={<Categorydis/>}></Route>
  <Route  path="/Country" element={<Country/>}></Route>
  <Route  path="/Countrydis" element={<Countrydis/>}></Route>
  <Route  path="/Order" element={<Order/>}></Route>
  <Route  path="/Orderdis" element={<Orderdis/>}></Route>
  <Route  path="/Product" element={<Product/>}></Route>
  <Route  path="/Productdis" element={<Productdis/>}></Route>
  <Route  path="/Review" element={<Review/>}></Route>
  <Route  path="/Reviewdis" element={<Reviewdis/>}></Route>
  <Route  path="/Subcategory" element={<Subcategory/>}></Route>
  <Route  path="/Subcategorydis" element={<Subcategorydis/>}></Route>
  <Route  path="/Wishlist" element={<Wishlist/>}></Route>
  <Route  path="/Wishlistdis" element={<Wishlistdis/>}></Route>
  <Route  path="/Contact" element={<Contact/>}></Route>
   <Route  path="/Home" element={<Home/>}></Route>
    <Route  path="/" element={<Indexx/>}></Route>
     <Route  path="/Registration" element={<Registration/>}></Route>

</Routes>

</>
  );
}

export default App;
