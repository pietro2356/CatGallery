import {type ReactElement, useEffect, useState} from "react";
import type {ICatData} from "../models/CatData.ts";
import {useParams} from "react-router";
import {fetchGattoById} from "../services/catApi.ts";

// http://localhost/gatto/:id

interface ICatDetailPageParams{
    catId: string;
}
// interface ICatDetailPageProps{}
// interface ICatDetailPageState{}

export function CatDetailPage(): ReactElement{

    const {catId} = useParams<ICatDetailPageParams>();

    const [cat, setCat] = useState<ICatData|null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string|null>(null);



    useEffect(() => {
        if (!catId) return;

        async function loadCatData(){
            setLoading(true);
            setError(null);

            try{
                const data = await fetchGattoById(catId!);
                setCat(data);
            }catch (e) {
                setError(e instanceof Error ? e.message : "Errore durante il caricamento");
            }finally {
                setLoading(false);
            }
        }

        loadCatData();
    }, [catId])

    if (loading) return <p>Gatto in caricamento...</p>
    if (error) return <p>{error}</p>
    if (!cat) return <p>Gatto sperduto!</p>

    const breed = cat.breeds && cat.breeds.length > 0 ?
        cat.breeds[0] : null;

    return(
        <div className="detail-card">
            <h2>{breed ? breed.name : `Gatto #${cat.id}`}</h2>
            <img
                src={cat.url}
                alt={cat.id}
                width={+cat.width <= 1024 ? cat.width : 1024}
            />
            {
                breed ? (
                    <div className="detail_info">
                        <p>Temperamento: {breed.temperament}</p>
                        <p>Storia: {breed.history}</p>
                    </div>
                ):(
                    <p>Nessun dettaglio aggiuntivo per questo micio!</p>
                )
            }
        </div>
    )
}