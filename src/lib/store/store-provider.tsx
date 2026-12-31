"use client";

import { setupListeners } from "@reduxjs/toolkit/query";
import { type ReactNode, useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "./store";

/** Creates one store per visitor. A shared one would mix up users' data on the server. */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);
  // Tells RTK Query when the tab loses focus, so polling can pause.
  useEffect(() => setupListeners(store.dispatch), [store]);
  return <Provider store={store}>{children}</Provider>;
}
