import { Character } from "./Character.js";

// A reusable custom HTML element that displays one Character.
export class CreatureCard extends HTMLElement {
  connectedCallback() {
    // Prevent rebuilding the card if the browser reconnects this element.
    if (this.hasAttribute("ready")) return;
    this.setAttribute("ready", "");

    this.character = new Character(
      this.getAttribute("name") || "Mystery Creature",
      this.getAttribute("mood") || "Friendly",
      this.getAttribute("greeting") || "Hello!"
    );

    const heading = document.createElement("h2");
    heading.textContent = this.character.name;

    const mood = document.createElement("p");
    mood.textContent = `Mood: ${this.character.mood}`;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `Say hello to ${this.character.name}`;

    this.response = document.createElement("p");
    this.response.className = "response";
    this.response.setAttribute("aria-live", "polite");

    button.addEventListener("click", () => {
      this.response.textContent = this.character.speak();
    });

    this.classList.add("creature-card");
    this.append(heading, mood, button, this.response);
  }
}

customElements.define("creature-card", CreatureCard);
