import React from 'react'

export default function Footer() {
  return (
    <div>
      <ul>
        <h3>Shop Categories</h3>
        {[Armchairs
Beds
Chairs
Decor
Sofas
Storage
Tables].map((i)=>(<><li><a href="#">{i}</a></li></>))}
      </ul>
      <ul>
        <h3>Useful Links</h3>
        {[Careers
Delivery
Help Center
Returns & Refunds
Newsletter
Status
Testimonials].map((i)=>(<><li><a href="#">{i}</a></li></>))}
      </ul>
      <ul>
        <h3>Account</h3>
        {[User Dashboard
Wishlist
Shipping & Delivery
Affiliate Program
Brand Assets
Support
Recommendations].map((i)=>(<><li><a href="#">{i}</a></li></>))}
      </ul>
      <ul>
        <h3>About Company</h3>
        {[About Us
Our Partners
Locations
Design Services
How it Works
Customers
Other Info].map((i)=>(<><li><a href="#">{i}</a></li></>))}
      </ul>

      <div>
        <p>copyright &copy; 2025 - creative themes</p>
        <div>
            {[facebook,twitter,instagram,linkdin,medium].map((i)=>(<><li><a href=""><span>{i}</span></a></li></>))}
        </div>
        <div>
            <p>privacy policy</p>
            <p>terms & conditions</p>
            <p>site map</p>
        </div>
      </div>
    </div>
  )
}


