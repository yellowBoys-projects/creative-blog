import Img from "../assets/product-35-500x500.webp";




export const ProductCard = () => {
  return (
    <>
      <div>
        <div>
          <img src={Img} alt="" />
         
        </div>
        <div>
          <div>
            <p>Aliquam Blandit</p>
            <p>Tables</p>
          </div>
          <div>
            <p>
              <span>$320.00</span>
            </p>
            <button>add to cart</button>
          </div>
        </div>
      </div>
    </>
  );
};

export const OfferCard = () => {
  return (
    <>
      <div>
        <img src={Img} alt="" />
        <h3>Special Discount 30% OFF</h3>
        <p>Aliquet sagittis purus faucibus egestas.</p>
        <button>browser now</button>
      </div>
    </>
  );
};
