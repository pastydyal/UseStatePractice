
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="task">
      <h2>1. Счётчик</h2>

      <p>Текущее значение: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        +
      </button>

      <button onClick={() => setCount(Math.max(0, count - 1))}>
        −
      </button>

      <button onClick={() => setCount(0)}>
        Сброс
      </button>
    </div>
  );
}

export default Counter;
