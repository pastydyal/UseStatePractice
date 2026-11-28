
import { useState } from 'react';

function Profile() {
  const initialProfile = {
    name: 'Анна',
    age: '20',
    city: 'Москва'
  };

  const [profile, setProfile] = useState(initialProfile);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile({
      ...profile,
      [name]: value
    });
  };

  const resetProfile = () => {
    setProfile(initialProfile);
  };

  return (
    <div className="task">
      <h2>7. Форма профиля</h2>

      <input
        type="text"
        name="name"
        placeholder="Имя"
        value={profile.name}
        onChange={handleChange}
      />

      <input
        type="number"
        name="age"
        placeholder="Возраст"
        value={profile.age}
        onChange={handleChange}
      />

      <input
        type="text"
        name="city"
        placeholder="Город"
        value={profile.city}
        onChange={handleChange}
      />

      <h3>Карточка профиля</h3>

      <p>Имя: {profile.name}</p>
      <p>Возраст: {profile.age}</p>
      <p>Город: {profile.city}</p>

      <button onClick={resetProfile}>
        Сбросить форму
      </button>
    </div>
  );
}

export default Profile;
