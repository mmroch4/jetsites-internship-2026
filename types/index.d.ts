import type {
  GTMPushPayload,
} from "./google-tag-manager";

declare global {
  interface Window {
    dataLayer: GTMPushPayload[];
  }
}

export {};
