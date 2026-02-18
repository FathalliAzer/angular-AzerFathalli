import { Injectable } from '@angular/core';
import { Suggestion } from '../models/suggestion';

@Injectable({
  providedIn: 'root'
})
export class SuggestionsService {
  private suggestions: Suggestion[] = [];
  private nextId = 1;

  constructor() {
    // Initialize with sample data if needed
  }

  addSuggestion(suggestion: Suggestion): void {
    suggestion.id = this.nextId++;
    this.suggestions.push(suggestion);
  }

  getSuggestions(): Suggestion[] {
    return this.suggestions;
  }

  getNextId(): number {
    return this.nextId;
  }
}
