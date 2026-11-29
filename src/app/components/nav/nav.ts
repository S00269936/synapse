import { Component, inject, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { User } from '../../services/user/user';

@Component({
  selector: 'app-nav',
  imports: [MatToolbarModule, MatFormFieldModule, MatSelectModule, MatButtonModule, MatMenuModule, MatInputModule],
  templateUrl: './nav.html'
})
export class Nav {
  private router = inject(Router);
  users = inject(User);

  //hardcoded for now, can swap for api.getAll() later
  notes = [1, 2, 3];

  //keeps the dropdown in sync with the url (e.g. after clicking a [[link]])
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