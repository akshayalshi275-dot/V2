import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="bg-gray-800 text-white py-4">
      <div class="px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <p>&copy; 2026 Client Management System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: []
})
export class FooterComponent {
  constructor() { }
}
