import React from "react"
import { BaseTemplate } from "./components/base-template"
import { HeadFC, PageProps } from "gatsby"

const ChatsPage: React.FC<PageProps> = () => {


    return BaseTemplate(
        <>
         Página de chats
        </>
    )
}

export default ChatsPage

export const Head: HeadFC = () => <title>Salas de chat</title>