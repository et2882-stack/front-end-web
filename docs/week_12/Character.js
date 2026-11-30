// A reusable class for the information and behavior of one creature.
export class Character {
  constructor(name, mood, greeting) {
    this.name = name;
    this.mood = mood;
    this.greeting = greeting;
    this.visits = 0;
  }

  speak() {
    this.visits++;
    return `${this.name}: ${this.greeting} (Hello count: ${this.visits})`;
  }
}
