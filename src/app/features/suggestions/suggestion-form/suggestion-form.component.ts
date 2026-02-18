import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionsService } from '../../../services/suggestions.service';

@Component({
  selector: 'app-suggestion-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent implements OnInit {
  suggestionForm!: FormGroup;

  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(
    private fb: FormBuilder,
    private suggestionsService: SuggestionsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Current date formatted as YYYY-MM-DD for input type="date"
    const currentDate = new Date().toISOString().substring(0, 10);

    this.suggestionForm = this.fb.group({
      // Title: Required, Min 5, Regex (Starts with Uppercase, only letters)
      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[A-Z][a-zA-Z]*$')
      ]],
      
      // Description: Required, Min 30
      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],
      
      // Category: Required
      category: ['', Validators.required],
      
      // Date: Readonly, Default = System Date
      date: [currentDate],
      
      // Status: Readonly, Default = 'en attente'
      status: ['en attente']
    });
  }

  onSubmit(): void {
    if (this.suggestionForm.valid) {
      const formValue = this.suggestionForm.value;

      // Create a new suggestion object
      const newSuggestion: Suggestion = {
        id: Math.floor(Math.random() * 10000),
        title: formValue.title,
        description: formValue.description,
        category: formValue.category,
        date: new Date(formValue.date),
        status: formValue.status,
        nbLikes: 0
      };

      this.suggestionsService.addSuggestion(newSuggestion);
      this.router.navigate(['/suggestions']);
    }
  }

  // Helper to access form controls easily in HTML
  get f() {
    return this.suggestionForm.controls;
  }
}
