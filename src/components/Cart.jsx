
import { useState } from 'react';

function Cart() {
  const products = [
    { id: 1, name: 'Ноутбук', price: 50000 },
    { id: 2, name: 'Мышь', price: 1500 },
    { id: 3, name: 'Клавиатура', price: 3000 }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const changeQuantity = (id, amount) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
      ).filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="task">
      <h2>10. Корзина товаров</h2>

      <h3>Каталог</h3>

      {products.map((product) => (
        <div key={product.id}>
          <p>
            {product.name} — {product.price.toLocaleString('ru-RU')} ₽
          </p>

          <button onClick={() => addToCart(product)}>
            Добавить в корзину
          </button>
        </div>
      ))}

      <hr />

      <h3>Корзина</h3>

      {cart.length === 0 && <p>Корзина пуста</p>}

      {cart.map((item) => (
        <div key={item.id}>
          <p>
            {item.name} — {item.price.toLocaleString('ru-RU')} ₽
          </p>

          <button onClick={() => changeQuantity(item.id, -1)}>
            −
          </button>

          <span> {item.quantity} шт. </span>

          <button onClick={() => changeQuantity(item.id, 1)}>
            +
          </button>

          <button onClick={() => removeFromCart(item.id)}>
            Удалить
          </button>

          <p>
            Стоимость: {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
          </p>
        </div>
      ))}

      <h3>
        Итого: {totalPrice.toLocaleString('ru-RU')} ₽
      </h3>
    </div>
  );
}

export default Cart;
