
import { useState } from 'react';

function ColorPicker() {
  const [color, setColor] = useState({
    name: 'Красный',
    value: 'red'
  });

  const colors = [
    { name: 'Красный', value: 'red' },
    { name: 'Зелёный', value: 'green' },
    { name: 'Синий', value: 'blue' }
  ];

  return (
    <div className="task">
      <h2>6. Выбор цвета</h2>

      <p>Выбранный цвет: {color.name}</p>

      <div
        style={{
          width: '100px',
          height: '100px',
          backgroundColor: color.value,
          borderRadius: '8px',
          marginBottom: '15px'
        }}
      />

      {colors.map((item) => (
        <button
          key={item.value}
          onClick={() => setColor(item)}
          style={{
            backgroundColor:
              color.value === item.value ? '#333' : '#646cff',
            outline:
              color.value === item.value ? '3px solid #999' : 'none'
          }}
        >
          {item.name}
        </button>
      ))}
    </div>
  );
}

export default ColorPicker;
