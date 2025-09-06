import * as React from "react"
import type { HeadFC, PageProps } from "gatsby"
import { BaseTemplate } from "./components/base-template"

const IndexPage: React.FC<PageProps> = () => {
  return BaseTemplate(
    <>
    Holiwis
    </>
  )

}

export default IndexPage

export const Head: HeadFC = () => <title>Home Page</title>
