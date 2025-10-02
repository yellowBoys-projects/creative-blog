import Layout from "./layout";
import Img1 from '../assets/home-hero-image-2.webp'
import Img2 from '../assets/home-hero-image-1.webp'
import RA from '../assets/right-arrow.svg'
export default function Home() {
  return (
    <div className="bg-slate-100">
      <Layout/>
    <Homepage/>  
    </div>
  )
}

function Homepage(){
  return(
    <>
    <section>
      <main className="bg-slate-200 max-w-11/12 my-5 mx-auto rounded-2xl">
        <div className="text-center w-4/5 mb-17 pt-10 mx-auto">
          <h1 className="text-3xl font-bold ">Exquisite design combined with functionalities</h1>
          <p className="text-md py-4 mb-8 ">Pellentesque ullamcorper dignissim condimentum volutpat consequat mauris nunc lacinia quis.</p>
          <a href="#" className="bg-green-950 text-white px-5 py-3 rounded-4xl capitalize text-md">shop now</a>
        </div>
        <div className="grid gap-8 items-center justify-center mx-auto w-11/12">
<div className="relative">
  <img src={Img2} alt="" className=" relative rounded-2xl w-full h-[36rem] bg-cover object-cover" />
  <div className=" bg-white text-center rounded-4xl px-4 py-2  absolute top-10 left-6">
    <p className="text-sm font-bold">wooden chair</p> 
    <span className="text-center">$199</span>
  </div>
    <button className=" absolute bottom-8 left-6 bg-white  px-4 py-1 rounded-4xl "><img className="w-10" src={RA} alt="" /></button>
</div>
<div className=" relative ">
  <img src={Img1} alt="" className=" relative rounded-2xl w-full h-[20rem] bg-cover object-cover" />
  <div className=" ">
    <p>pretium elite</p>
    <span>$130</span>
    <button><img src={RA} alt="" className="w-8" /></button>
  </div>
</div>
<div className="w-full rounded-2xl bg-green-950 text-white text-center py-5">
  <h4 className="text-2xl font-bold  uppercase mb-2">25% off</h4>
  <p className="text-sm mb-9">donec ac odio tempor dapibus.</p>
  <a href="#" className="bg-green-900 px-5 py-3 rounded-4xl capitalize">explore now</a>
</div>
        </div>
      </main>
    </section>
    </>
  )
}
