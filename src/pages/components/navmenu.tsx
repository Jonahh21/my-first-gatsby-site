import { Link } from "gatsby"
import React from "react"

export const NavMenu = () => {

    const destinations = [
        "/inicio",
        "/chats"
    ]

    return (<nav className="menu bg-base-200 rounded-box w-full m-4">
        {destinations.map((link) => {
            return (
                <Link to={routeToName(link) == "Inicio" ? "/" : link} className="link underline text-blue-600 hover:text-blue-800 visited:text-purple-600 m-2">{routeToName(link)}</Link>
            )
        })}
    </nav>)
}

function routeToName(link: string): string {
    return link.replace("/", "").replace("-", " ").replace(/^([a-z])/gm, (x) => x.toUpperCase())
}