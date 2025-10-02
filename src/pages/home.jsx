import Layout, { Banner, Navbar } from "./layout";

import avathar1  from '../assets/home-avatar-1.webp'
import avathar2 from '../assets/home-avatar-2.webp'
import avathar3  from '../assets/home-avatar-3.webp'

import Img1 from '../assets/home-hero-image-1.webp'
import Img2 from '../assets/home-hero-image-2.webp'

import RArrow from '../assets/right-arrow-svgrepo-com.svg'
import Seller from "./seller";

export default function Home() {
  return(
    <div>
    <Banner/>
    <Navbar/>
      <Content/>
<Seller/>

    </div>
  );
}

function Content() {
  return (
    <>
      <section>
        <div>
          <h1>Exquisite design combined with functionalities</h1>
          <p>
            Pellentesque ullamcorper dignissim condimentum volutpat consequat
            mauris nunc lacinia quis.
          </p>
          <div>
            <ul>
              {[avathar1, avathar2, avathar3].map((i) => (
                <>
                  <li>
                    <img src={i} alt="" />
                  </li>
                </>
              ))}
              <span>Contact with our expert</span>
            </ul>
          </div>
          <button>shop now</button>
        </div>
        <div>
          <div>
            <img src={Img1} alt="" />
            <div>
              <p>Wooden Chair</p>
              <span>$199</span>
              <button><span><img src={RArrow} alt="" /></span></button>
            </div>
          </div>
          <div>
            <img src={Img2} alt="" />
            <div>
              <p> Pretium Elite</p>
              <span>$130</span>
            </div>
            <button>
              <img src={RArrow} alt="" />
            </button>
          </div>
          <div>
            <span>25% Off</span>
            <p>donec ac odio tempor dapidus.</p>
            <button>expore now</button>
          </div>
        </div>
      </section>
    </>
  );
}
