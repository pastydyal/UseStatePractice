
import { useState } from 'react';

function Password() {
  const [password, setPassword] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="task">
      <h2>5. Показать пароль</h2>

      <input
        type={isVisible ? 'text' : 'password'}
        placeholder="Введите пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? 'Скрыть пароль' : 'Показать пароль'}
      </button>
    </div>
  );
}

export default Password;
