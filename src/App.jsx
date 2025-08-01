import "./App.css";
import Board from "./components/Board";

function App() {
  // TODO:
  // - ek ladder ke starting ke sth uske end ka co-ords bhi rkhne hn
  // = same ek snake ke end ke sth uske starting ke co-ords bhi rkhne hn , for easy navigation throughout the board
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h2>
        Snakes
        <br /> & <br />
        Ladders
      </h2>
      <Board />
    </div>
  );
}

export default App;
