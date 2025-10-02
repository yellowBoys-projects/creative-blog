import React from "react";
import { OfferCard, ProductCard } from "../component/card";

export default function Seller() {
  return (
    <div>
      <h2>Bestsellers of the week</h2>
      pam elementum pulvinar etiam non quam. Faucibus nisl tincidunt eget nullam
      non nisi elementum sagittis vitae et leo duis ut diam quam.
      <div>
        <ProductCard />
      </div>
    </div>
  );
}

function Selling() {
  return (
    <section>
      <h2>Top selling furniture</h2>
      <p>
        Quam elementum pulvinar etiam non quam. Faucibus nisl tincidunt eget
        nullam non nisi elementum sagittis vitae et leo duis ut diam quam.
      </p>
      <div>
        <ProductCard />
      </div>
    </section>
  );
}

function SpecialOffer() {
  return (
    <>
      <section>
        <div>
          <div>
            <h2>Special offers</h2>
            <p>
              Quam elementum pulvinar etiam non quam tincidunt eget nullam non.
            </p>
          </div>
          <div>
            <button>
              see all <span></span>
            </button>
          </div>
        </div>
        <div>
          <OfferCard />
        </div>
      </section>
    </>
  );
}
