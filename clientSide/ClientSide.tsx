"use client";

import bar from "bar";
import { useEffect } from "react";

export function ClientSide() {
  useEffect(() => {
    bar.default();
  });
  return <>ClientSide</>;
}
