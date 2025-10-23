import React from "react";
import "./Cart.css";

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface Cart {
  items: CartItem[];
  onRemove: (id: number) => void;
}

const Cart: React.FC<Cart> = ({ items, onRemove }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      <h2>Кошик</h2>
      {items.length === 0 ? (
        <p className="cart__empty">Empty</p>
      ) : (
        <>
          <ul className="cart__list">
            {items.map((item) => (
              <li key={item.id} className="cart__item">
                <img src={item.image} alt={item.title} className="cart__image" />
                <div className="cart__info">
                  <p className="cart__title">{item.title}</p>
                  <p className="cart__price">{item.price} грн</p>
                </div>
                <button
                  className="cart__remove"
                  onClick={() => onRemove(item.id)}
                >
                  Видалити
                </button>
              </li>
            ))}
          </ul>
          <div className="cart__total">Всього: {total} грн</div>
        </>
      )}
    </div>
  );
};

export default Cart;