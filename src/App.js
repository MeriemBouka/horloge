import Horloge from "./Horloge";
import "./style.css";
import Titre from "./Titre";
function App() {
  return (
    <>
      <Titre className="titre" />
      <div className="page">
        <Horloge />
      </div>
    </>
  );
}

export default App;
