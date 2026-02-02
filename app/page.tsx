import { SearchStore } from "@/src/features/search/store";
import { SearchResults } from "@/src/features/search/molecules/search-results";

export default function Home() {
  return (
    <SearchStore>
      <SearchResults />
    </SearchStore>
  );
}
