import './App.css';
import Usercard from './componenets/UserCard';

import op from './assets/op.jpg';
import ooo from './assets/ooo.jpg';
import OIP from './assets/OIP.jpg';

function App() {
  return (
    <div className="container">
      <Usercard name="op" info="hot" imagePath={op} />
      <Usercard name="ooo" info="ladyfinger" imagePath={ooo} />
      <Usercard name="OIP" info="Viper" imagePath={OIP} />
    </div>
  );
}

export default App;