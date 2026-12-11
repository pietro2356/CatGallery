import type {ICatData} from "../models/CatData.ts";

const API_KEY = 'live_3Wia9igZ6zsEJz4Gc7rxf9WBzHlk0nKWa1Z0MNy4kMMGgy4Gne2VojT9Ai4KvPzI';

export async function fetchGatti(limit = 6): Promise<ICatData[]>{
    const res = await fetch(
        `https://api.thecatapi.com/v1/images/search?limit=${limit}&has_breeds=1`,
        {
            headers: {
                'x-api-key': API_KEY
            }
        }
    );

    if (!res.ok) throw new Error("Errore HTTP durante il caricamento...");

    return res.json();
}

export async function fetchGattoById(id: string): Promise<ICatData>{
    const res = await fetch(
        `https://api.thecatapi.com/v1/images/${id}`,
        {
            headers: {
                'x-api-key': API_KEY
            }
        }
    );

    if (!res.ok) throw new Error("Errore HTTP durante il caricamento...");

    return res.json();
}