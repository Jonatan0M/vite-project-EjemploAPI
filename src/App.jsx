import './App.css'
import Image1 from './assets/rick-morty.png'
import {useState} from 'react';
import Characters from './components/Characters';

function App() {
  const [characters, setCharacters] = useState([]);
  const reqApi=async ()=>{
    const api = await fetch('https://rickandmortyapi.com/api/character')
    console.log(api);
    const characterAPI = await api.json();
    console.log(characterAPI);
    console.log(characters);
    setCharacters(characterAPI.results); 
    console.log(characters);
    //console.log('Click');
  };
  return (
    <div className="App">
       <header className="App-header">
        <h1 className="title">Rick & Morty</h1>
        {characters.length > 0 ? 
          (
            <Characters characters={characters}/>
          ):(
            <>
              <img src={Image1} className="img-home" alt="Rick and Morty" />
              <button onClick={reqApi} className="btn-search">Buscar Personajes</button>
            </>
          )
        }
      </header>
    </div>
  )
}

export default App