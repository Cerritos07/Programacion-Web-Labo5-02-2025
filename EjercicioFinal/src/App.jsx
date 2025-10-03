// src/App.jsx
import CardPlayer from './CardPlayer';
import { players } from './players';

function App() {
  return (
    <div>
      {players.map((p, index) => (
        <CardPlayer key={index} player={p} />
      ))}
    </div>
  );
}

export default App;


