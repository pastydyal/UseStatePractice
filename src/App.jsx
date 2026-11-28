import './App.css';
import Counter from './components/Counter';
import ToggleText from './components/ToggleText';
import Greeting from './components/Greeting';
import ThemeSwitcher from './components/ThemeSwitcher';
import Password from './components/Password';
import ColorPicker from './components/ColorPicker';
import Profile from './components/Profile';
import ShoppingList from './components/ShoppingList';
import TodoList from './components/TodoList';
import Cart from './components/Cart';

function App() {
  return (
    <div className="container">
      <h1>Практика React — useState</h1>

      <Counter />
      <ToggleText />
      <Greeting />
      <ThemeSwitcher />
      <Password />
      <ColorPicker />
      <Profile />
      <ShoppingList />
      <TodoList />
      <Cart />
    </div>
  );
}

export default App;
