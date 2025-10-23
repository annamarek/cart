import './App.css'
import phone1 from './assets/phone1.webp'
import phone2 from './assets/phone2.png'

function Header() {
  return (
    <>
      <div className='header'>
        <img src={phone1} alt="Photo1" />
        <img src={phone2} alt="Photo2" />
      </div>
    </>
  );
}

export default Header;