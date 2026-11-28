
import { useState } from 'react';

function ToggleText() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="task">
      <h2>2. Показать / скрыть текст</h2>

      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? 'Скрыть' : 'Показать'}
      </button>

      {isVisible && <p>Привет! Этот текст можно скрывать и показывать.</p>}
    </div>
  );
}

export default ToggleText;
