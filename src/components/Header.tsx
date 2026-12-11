import type {ReactElement} from "react";

interface HeaderProps{
    catNumber: number
}

export function Header({catNumber}: HeaderProps): ReactElement{
    return (
        <header>
            <h1>Galleria Gatti</h1>
            <h3>La galleria più bella del regno Gatto</h3>
            <h4>Gatti in galleria: {catNumber}</h4>
        </header>
    )
}