"use client";
import { useEffect, useState } from "react";
import { ClientSide } from "./ClientSide";

export default function Page() {
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    setIsLoaded(true);
  });
  return <div>{isLoaded ? <ClientSide /> : "hello"}</div>;
}
