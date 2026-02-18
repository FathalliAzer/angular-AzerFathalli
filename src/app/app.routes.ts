import { Routes } from '@angular/router';
import { SuggestionListComponent } from './features/suggestions/suggestion-list/suggestion-list.component';
import { SuggestionFormComponent } from './features/suggestions/suggestion-form/suggestion-form.component';

export const routes: Routes = [
  { path: 'suggestions', component: SuggestionListComponent },
  { path: 'suggestions/add', component: SuggestionFormComponent },
  { path: '', redirectTo: '/suggestions', pathMatch: 'full' }
];
