import funituresvg from '../assets/furniture-logo.svg'
import favsvg from '../assets/favorite.svg'
import shoppingbagsvg from '../assets/shopping-bag.svg'
import menusvg from '../assets/menu.svg'

export default function Layout() {
  return (
    <div>
      <nav className='bg-white flex items-center justify-between px-8 py-6'>
       <a href="#" className='flex items-center capitalize'><img className='size-7' src={funituresvg} alt="" /><span className='font-bold text-xl'>funiture</span></a>
       <div className='flex items-center space-x-3'>
        <a href="#"><img className='size-6' src={favsvg} alt="" /></a>
        <a href="#"><img className='size-6' src={shoppingbagsvg} alt="" /></a>
        <a href="#"><img className='size-6' src={menusvg} alt="" /></a>
       </div>
      </nav>
    </div>
  )
}
