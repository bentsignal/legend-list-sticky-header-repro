"use client";

import { Container } from "../atom/container";
import { Icon } from "../atom/icon";
import { Input } from "../atom/input";
import { ClearButton } from "../atom/clear-button";

function SearchBar() {
  return (
    <Container>
      <Icon />
      <Input />
      <ClearButton />
    </Container>
  );
}

export { SearchBar };
