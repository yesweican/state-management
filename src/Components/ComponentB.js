import { UserContext } from "../App";
import React, { useContext }  from "react";
// Child Component
export const ComponentB = ({ name, isPacked }) => {
  const user = useContext(UserContext);
  // If the item is packed, the component returns null and renders nothing
  if (isPacked) {
    return null;
  }
  
  // Otherwise, it renders the list item
  return <p className="item">{user}'s {name}</p>;
}