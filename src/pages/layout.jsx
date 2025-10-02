import facebook from '../assets/facebook.svg'
import youtube from '../assets/youtube-circle.svg'
import whatsapp from '../assets/whatsapp-circle.svg'
import instagram from '../assets/instagram-circle.svg'
import twitter from '../assets/twitter-alt-square.svg'

import user  from '../assets/user-circle-svgrepo-com.svg'
import favorite  from '../assets/favorite-svgrepo-com.svg'
import shoppingbag  from '../assets/shopping-bag-4-svgrepo-com.svg'
import anglue  from '../assets/arrow-up-outside-263-svgrepo-com.svg'

import address from '../assets/address-svgrepo-com.svg'
import phonecall from '../assets/phone-call-alt-1-svgrepo-com.svg'

export default function Layout() {
  return <div>

  </div>;
}

export function Banner() {
  return (
    <>
      <header>
        <div>
          <div>
            {["showrooms", "custom work", "gift cards"].map((i) => (
              <p>{i}</p>
            ))}
          </div>
          <div>
            {[youtube, twitter, instagram, facebook, whatsapp].map((i) => (
              <i><img src={i} alt="" /></i>
            ))}
          </div>
        </div>
      </header>
    </>
  );
}

export function Navbar() {
const collections = [
  {id:1,svg:'',name:'chairs'},
  {id:1,svg:'',name:'storage'},
  {id:1,svg:'',name:'armchairs'},
  {id:1,svg:'',name:'sofas'},
  {id:1,svg:'',name:'beds'},
  {id:1,svg:'',name:'tables'},
  {id:1,svg:'',name:'decor'},
]

  return (
    <>
      <nav>
        <div>
          <a href="#">
            furniture
          </a>
          <form action="">
            <input type="text" />
            <input type="submit" />
          </form>
        </div>
        <div>
          <ul>
            {["home", "shop", "about us", "news", "contact us"].map((i) => (
              <>
                <li>
                  <a href="#">{i}</a>
                </li>
              </>
            ))}
          </ul>
          <ul>
            {[user,favorite,anglue,shoppingbag].map((i) => (
              <>
                <li>
                  <img src={i} alt="" />
                </li>
              </>
            ))}
          </ul>
        </div>
        <div>
          <div>
            {['chairs','storage','armchairs','sofas','beds','tables','decor'].map((i) => (
              <>
                <li>
                  <a href="#">{i}</a>
                </li>
              </>
            ))}
          </div>
          <div>
            <div>
              <img src={address} alt="" />
              <p>address:</p>
              <p>street name, ny 38954</p>
            </div>
            <div>
              <img src={phonecall} alt="" />
              <p>phone:</p>
              <p>578-393-4937</p>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
