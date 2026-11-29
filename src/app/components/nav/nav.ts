import { Component, inject, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-nav',
  imports: [MatToolbarModule, MatFormFieldModule, MatSelectModule],
  templateUrl: './nav.html'
})
export class Nav {
  private router = inject(Router);

  //hardcoded for now, can swap for api.getAll() later
  notes = [1, 2, 3];

  //keeps the dropdown in sync with the url
  current = signal<number | null>(null);

  constructor() {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => {
        const match = this.router.url.match(/\/note\/(\d+)/);
        this.current.set(match ? Number(match[1]) : null);
      });
  }

  open(id: number) {
    this.router.navigate(['/note', id]);
  }
}