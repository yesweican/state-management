import { ComponentB } from "./ComponentB";
import { ComponentC } from "./ComponentC";
import { UserContext } from "../App";
import React, { useContext }  from "react";

// Parent Component
export const ComponentA = () => {
  const user = useContext(UserContext);
  return (
    <section>
      <h1>{ user }'s Packing List</h1>
      <ul>

        <UserContext.Provider value={user}>
          <ComponentB isPacked={true} name="Space suit" />
          <ComponentC isPacked={false} name="Photo of Tam" />
        </UserContext.Provider>

      </ul>
    </section>
  );
}