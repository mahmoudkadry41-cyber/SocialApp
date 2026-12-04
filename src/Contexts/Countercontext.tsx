import { createContext, useState } from "react";

export const CounterContext = createContext();
export function CreateContextProvider({ children }) {
  let [count, setcount] = useState(0);
  function inc() {
    count++;
  }
  function dec() {
    count--;
  }
  return (
    <CounterContext.Provider value={{ count, inc, dec }}>
      {children}
    </CounterContext.Provider>
  );
}
