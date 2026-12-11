import {useState} from "react";
import type {ICatData} from "../models/CatData.ts";

interface ICatCardProps{
    catData: ICatData;
}

export function CatCard({catData}:ICatCardProps) {
    // const [titolo, setTitolo] = useState('Titoo');
    const [imgSrc, setImgSrc] = useState('https://cdn2.thecatapi.com/images/8n0.jpg');
    const [dettagli, setDettagli] = useState('Gatto bello');

    const breed = catData.breeds && catData.breeds.length > 0 ?
        catData.breeds[0] : null;

    return (
        <div>
            <h3>titolo: {breed?.name ?? catData.id}</h3>
            <img
                src={catData.url ?? imgSrc}
                alt={catData.id}
                width={+catData.width <= 1024 ? catData.width : 1024}
            />
            <p>{breed?.temperament ?? dettagli}</p>
        </div>
    );
}