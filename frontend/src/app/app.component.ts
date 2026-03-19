import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    SidebarComponent,
    HeaderComponent,
    FooterComponent,
    LoadingSpinnerComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Main Layout Container -->
      <div class="flex h-screen">
        <!-- Sidebar -->
        <app-sidebar class="hidden lg:block"></app-sidebar>
        
        <!-- Main Content -->
        <div class="flex-1 flex flex-col overflow-hidden">
          <!-- Header -->
          <app-header></app-header>
          
          <!-- Main Content Area -->
          <main class="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 lg:p-6">
            <router-outlet></router-outlet>
          </main>
          
          <!-- Footer -->
          <app-footer></app-footer>
        </div>
      </div>
      
      <!-- Loading Spinner -->
      <app-loading-spinner></app-loading-spinner>
    </div>
  `,
  styles: []
})
export class AppComponent {
  title = 'Client Management System';
}
