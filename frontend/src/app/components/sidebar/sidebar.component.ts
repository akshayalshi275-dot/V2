import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside class="w-64 bg-white shadow-lg h-full">
      <div class="p-4">
        <h2 class="text-xl font-bold text-gray-800">CMS Menu</h2>
      </div>
      <nav class="mt-4">
        <ul class="space-y-2">
          <li>
            <a routerLink="/dashboard" routerLinkActive="bg-blue-100 text-blue-600" 
               class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Dashboard
            </a>
          </li>
          <li>
            <a routerLink="/clients" routerLinkActive="bg-blue-100 text-blue-600"
               class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Clients
            </a>
          </li>
          <li>
            <a routerLink="/products" routerLinkActive="bg-blue-100 text-blue-600"
               class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Products
            </a>
          </li>
          <li>
            <a routerLink="/services" routerLinkActive="bg-blue-100 text-blue-600"
               class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Services
            </a>
          </li>
          <li>
            <a routerLink="/amc" routerLinkActive="bg-blue-100 text-blue-600"
               class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              AMC
            </a>
          </li>
          <li>
            <a routerLink="/inventory" routerLinkActive="bg-blue-100 text-blue-600"
               class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Inventory
            </a>
          </li>
          <li>
            <a routerLink="/finance" routerLinkActive="bg-blue-100 text-blue-600"
               class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Finance
            </a>
          </li>
          <li>
            <a routerLink="/documents" routerLinkActive="bg-blue-100 text-blue-600"
               class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Documents
            </a>
          </li>
          <li>
            <a routerLink="/reports" routerLinkActive="bg-blue-100 text-blue-600"
               class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Reports
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  `,
  styles: []
})
export class SidebarComponent {
  constructor() { }
}
