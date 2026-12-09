import {type ReactElement, useState} from 'react'
import './App.css'
import {Header} from "./components/Header.tsx";
import {CatCard} from "./components/CatCard.tsx";
import type {ICatData} from "./models/CatData.ts";

function App(): ReactElement {
  const [cats, setCats] = useState<ICatData[]>([]);

  function handleFetchGatti(){
      console.log("Caricamento gatti");
  }

  return (
    <>
      <Header/>
      <button onClick={handleFetchGatti}>
          Scarica immagini gattini
      </button>
        <div className="card-container">
            {
                cats.length === 0 ?
                <h2>Ancora nessun Gatto</h2> :
                    cats.map((gatto) => {
                        // Logiche complicattissime
                        return (
                            <CatCard catData={gatto}/>
                        )
                    })
            }
        </div>
    </>
  )
}

export default App
