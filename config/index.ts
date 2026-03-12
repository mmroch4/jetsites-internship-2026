export interface SearchConfig {
  searchAlgoliaId: string;
  searchAlgoliaApiKey: string;
  searchAlgoliaIndexName: string;
}

// Values available at https://github.com/JetBrains/kotlin-web-site
export const SEARCH_CONFIG = {
  searchAlgoliaId: "7961PKYRXV",
  searchAlgoliaApiKey: "1bfad5fdbae302b33d844ed1b43ec4d5",
  searchAlgoliaIndexName: "prod_KOTLINLANG_WEBHELP",
} as SearchConfig;

// Value available at https://github.com/JetBrains/kotlin-web-site
export const GTM_ID = "GTM-5P98";

export const ORIGIN = "https://kotlinlang.org"
