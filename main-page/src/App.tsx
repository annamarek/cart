import { useState } from "react";
import './App.css'
import Footer from './Footer'
import Header from './Header'
import Btn from './assets/btn.png'
import card1 from './assets/card1.jpg'
import card2 from './assets/card2.jpg'
import card3 from './assets/card3.jpg'
import card4 from './assets/card4.jpeg'
import card5 from './assets/card5.jpg'
import card6 from './assets/card6.jpg'
import compareIcon from './assets/compare.png'
import Cart from "./Cart";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

function App() {

  const products: Product[] = [
    { id: 1, title: 'Чохол BMW iPhone 15 Pro Max 6.7" black hardcase Perforated...', price: 1780, image: card1 },
    { id: 2, title: "Навушники Realme Buds Air 7 Pro (Glory Beige)", price: 3449, image: card2 },
    { id: 3, title: "Смартфон Honor 90 8/256GB Black (UA)", price: 16949, image: card3 },
    { id: 4, title: "Ноутбук Xiaomi Redmi Book 16 2025 C5-220H 16/512GB...", price: 34749, image: card4 },
    { id: 5, title: "Стайлер Dyson Airwrap i.d. HS08 Complete Long...", price: 24199, image: card5 },
    { id: 6, title: "Ноутбук HP Victus 15-fb2724nw (B4MD6EA)", price: 27899, image: card6 },
  ];

  const [cart, setCart] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  function btnCompare() {
    alert('Порівняти')
  }

  function addToCart(product: Product) {
    setCart((prev) => [...prev, product]);
  }

  function removeFromCart(id: number) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function toggleCart() {
    setIsCartOpen(!isCartOpen);
  }

  return (
    <>
      <button className="cart-button" onClick={toggleCart}>
        🛒 Cart ({cart.length})
      </button>

      {isCartOpen && <Cart items={cart} onRemove={removeFromCart} />}
      <Footer />
      <div className='title'>
        <h2>Новинки</h2>
        <img className='btn-image' src={Btn} alt="Button" />
      </div>
      
      <div className="cards">
        {products.map((item) => (
          <div key={item.id} className="card">
            <span className="card__badge">NEW</span>
            <div className="card__header">
              <h3 className="card__title">{item.title}</h3>
              <img src={item.image} alt={item.title} className="card__image" />
            </div>
            <p className="card__price">
              <span className="card__price-value">{item.price}</span>
              <span className="card__price-currency"> грн</span>
            </p>
            <div className="card__actions">
              <button className="order-btn" onClick={() => addToCart(item)}>
                Купити
              </button>
              <img
                onClick={btnCompare}
                src={compareIcon}
                alt="Compare"
                className="card__compare"
              />
            </div>
          </div>
        ))}
      </div>

      {/* <Cart items={cart} onRemove={removeFromCart} /> */}

      <Header />
    </>
  )
}

export default App