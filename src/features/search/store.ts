"use client";

import { useState } from "react";
import { createStore } from "rostra";

function useInternalStore() {
  const [searchTerm, setSearchTerm] = useState("");

  return {
    searchTerm,
    setSearchTerm,
  };
}

export const { Store: SearchStore, useStore: useSearchStore } =
  createStore(useInternalStore);
