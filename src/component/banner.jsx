export const Ads = () => {
  return (
    <>
      <section>
        <div>
          <h2>Browse by rooms</h2>
          <p>
            Sit massa etiam urna id. Non pulvinar aenean ultrices lectus vitae
            imperdiet vulputate a eu. Aliquet ullamcorper leo mi vel sit pretium
            euismod eget.
          </p>
          <img src="" alt="" />
          <div>
            <p>Living Room</p>
            <span>15 products</span>
          </div>
        </div>
        <div>
          <div>
            <img src="" alt="" />
            <div>
              <p>Bedroom</p>
              <span>24 products</span>
            </div>
          </div>
          <div>
            <img src="" alt="" />
            <div>
              <p>Walk-in Closet</p>
              <span>30 products</span>
            </div>
          </div>
          <div>
            <img src="" alt="" />
            <div>
              <p>Kitchen</p>
              <span>24 products</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export const QualityCard = () => {
  return (
    <>
      <section>
        <div>
          <h2>Luxurious Furniture Starts with the Best Quality Materials</h2>
          <p>
            Donec et odio pellentesque diam volutpat commodo amet consectetur
            adipiscing elit ut aliquam purus vitae et leo duis ut diam quam
            nulla porttitor. Sodales ut eu sem integer vitae justo eget magna.
          </p>
          <button>learn more</button>
        </div>
        <div>
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
        </div>
      </section>
    </>
  );
};

export const Logos = ({ img }) => {
  return (
    <>
      <div>
        <img src={img} alt="" />
      </div>
    </>
  );
};

export const FormBanner = () => {
  return (
    <>
      <div>
        <img src="" alt="" />
        <h5>Important updates waiting for you!</h5>
        <p>Subscribe and grab 20% OFF!</p>
      </div>
      <div>
        <form action="">
          <input type="text" placeholder="your email.*" />
          <button>subscribe</button>
        </form>
      </div>
    </>
  );
};
