import './App.css'
import cryptoPay from './assets/crypto.webp'
import variantPhone from './assets/variants.png'

function Footer() {
  return (
    <>
      <div className='footer'>
        <img src={cryptoPay} alt="Photo1" />
        <img src={variantPhone} alt="Photo2" />
      </div>
    </>
  );
}

export default Footer;