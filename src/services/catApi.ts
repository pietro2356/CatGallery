import type {ICatData} from "../models/CatData.ts";

const API_KEY = '<LA_TUA_CHIAVE_MAGICA>';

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