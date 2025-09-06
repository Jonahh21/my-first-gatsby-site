import * as React from "react";
import { NavMenu } from "./navmenu";


export const BaseTemplate = (content: React.JSX.Element) => {
  return (
    <main>
      <div className="mx-auto flex h-screen overflow-y-scroll m-10 gap-4">
        <div className="flex-1 w-[100%]">
          <NavMenu />
        </div>
        <div className="flex-3 bg-blue-300 w-[100%]">
          {content}
        </div>
      </div>
    </main>
  );
};
