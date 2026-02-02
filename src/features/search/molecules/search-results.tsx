"use client";

import type { LegendListRenderItemProps } from "@legendapp/list";
import { LegendList } from "@legendapp/list";
import type { Profile } from "../types";
import { SearchBar } from "./search-bar";
import { profiles } from "../data";
import { useSearchStore } from "../store";

export function SearchResults() {
  const searchTerm = useSearchStore((s) => s.searchTerm.trim());

  const filteredProfiles = profiles.filter((profile) =>
    profile.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col max-w-xl mx-auto mt-12">
      <SearchBar />
      <LegendList
        data={filteredProfiles}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        maintainVisibleContentPosition={true}
        recycleItems={true}
        ListHeaderComponent={<div className="mb-4" />}
        style={{
          height: "calc(100dvh - 96px)",
        }}
        contentContainerStyle={{
          flex: 1,
        }}
        ListEmptyComponent={
          searchTerm.length === 0 ? (
            <div className="flex flex-1 items-center justify-center py-4">
              <p className="text-muted-foreground">
                Search for other users on Ruby
              </p>
            </div>
          ) : filteredProfiles.length === 0 ? (
            <div className="flex flex-1 items-center justify-center py-4">
              <p className="text-muted-foreground">No users found</p>
            </div>
          ) : null
        }
        ListFooterComponent={() => (
          <div className="my-4 mb-36 flex w-full items-center justify-center" />
        )}
      />
    </div>
  );
}

function renderItem(props: LegendListRenderItemProps<Profile>) {
  return <SearchResult {...props} />;
}

function keyExtractor(profile: Profile) {
  return profile.username;
}

function SearchResult({ item }: LegendListRenderItemProps<Profile>) {
  return (
    <div className="hover:bg-muted/50 flex items-center gap-3 rounded-lg px-4 py-3">
      <div className="size-10 rounded-full bg-muted" />
      <div className="flex flex-col">
        <span>{item.name}</span>
        <span className="text-sm text-muted-foreground">{item.username}</span>
      </div>
    </div>
  );
}
