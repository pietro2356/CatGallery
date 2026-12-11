import {type ReactElement, useState} from 'react'
import './App.css'
import {Header} from "./components/Header.tsx";
import {CatCard} from "./components/CatCard.tsx";
import type {ICatData} from "./models/CatData.ts";
import {fetchGatti} from "./services/catApi.ts";

function App(): ReactElement {
  const [cats, setCats] = useState<ICatData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string|null>(null);

  function handleEliminaGatti(){
      setCats([]);
  }

  async function handleFetchGatti(){
      console.log("Caricamento gatti...");

      setLoading(true);
      setError(null);

      try{
          const risultati = await fetchGatti(6);
          // setCats(risultati);
          setCats([...risultati, ...cats])
      }catch (e) {
          if (e instanceof Error){
              console.error(e.message);
              setError(e.message);
          }else{
              console.error("Errore imprevisto durante la richiesta");
              setError("Errore imprevisto durante la richiesta")
          }
      }finally {
          setLoading(false);
      }
  }

  return (
    <>
        <Header catNumber={cats.length}/>
        <button onClick={handleFetchGatti}>
          Scarica immagini gattini
        </button>
        <button onClick={handleEliminaGatti}>
          Elimina gattini
        </button>
        {error && <p>{error}</p>}
        {/*{error === null ? <p>{error}</p> : null}*/}

        {!loading && cats.length === 0 && !error && (
            <p>Ancora nessun Gatto presente nella lista</p>
        )}

        <div className="card-container">
            {cats.map((gatto) => {
                // Logiche complicattissime
                return (
                    <CatCard key={gatto.id} catData={gatto}/>
                )
            })}
        </div>
    </>
  )
}

export default App
