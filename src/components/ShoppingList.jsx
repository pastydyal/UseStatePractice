
import { useState } from 'react';

function ShoppingList() {
  const [product, setProduct] = useState('');
  const [products, setProducts] = useState([]);

  const addProduct = () => {
    const title = product.trim();

    if (!title) return;

    const newProduct = {
      id: crypto.randomUUID(),
      name: title
    };

    setProducts([...products, newProduct]);
    setProduct('');
  };

  const removeProduct = (id) => {
    setProducts(products.filter((item) => item.id !== id));
  };

  return (
    <div className="task">
      <h2>8. Список покупок</h2>

      <input
        type="text"
        placeholder="Название товара"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
      />

      <button onClick={addProduct}>
        Добавить
      </button>

      <ul>
        {products.map((item) => (
          <li key={item.id}>
            {item.name}

            <button onClick={() => removeProduct(item.id)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>

      {products.length === 0 && <p>Список покупок пуст</p>}
    </div>
  );
}

export default ShoppingList;
