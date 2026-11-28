
import { useState } from 'react';

function Greeting() {
  const [name, setName] = useState('');

  return (
    <div className="task">
      <h2>3. Приветствие</h2>

      <input
        type="text"
        placeholder="Введите имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>
        {name.trim() ? `Привет, ${name}!` : 'Введите имя'}
      </p>
    </div>
  );
}

export default Greeting;
