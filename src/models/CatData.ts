export interface ICatData {
    id: string;
    url: string;
    width: string;
    height: string;
    breeds: ICatBreeds[];
}

export interface ICatBreeds {
    id: string;
    name: string;
    temperament: string;
    history: string;
}