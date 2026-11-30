import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Vitest n'active pas `globals: true` : l'auto-cleanup de Testing Library
// (qui détecte un `afterEach` global) ne se déclenche jamais. Cleanup explicite.
afterEach(() => {
  cleanup();
});

// jsdom n'implémente pas showModal()/close() de <dialog> : on reproduit
// le minimum observable (attribut `open` + événement `close`).
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal(
    this: HTMLDialogElement,
  ) {
    this.setAttribute("open", "");
  };
}
if (!HTMLDialogElement.prototype.close) {
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
}
