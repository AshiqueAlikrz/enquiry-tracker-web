"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", { dateStyle: "full" });
const subscribe = () => () => {};

/** Today's date in the visitor's time zone. Empty on the server, which can't know it. */
export function Today() {
  const today = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => "",
  );
  return <p className="min-h-5 text-sm text-muted-foreground">{today}</p>;
}
