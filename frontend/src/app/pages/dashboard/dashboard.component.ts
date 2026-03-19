import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6">
      <h1 class="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-white p-6 rounded-lg shadow">
          <h3 class="text-sm font-medium text-gray-500">Total Clients</h3>
          <p class="text-2xl font-bold text-gray-900">150</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow">
          <h3 class="text-sm font-medium text-gray-500">Active Contracts</h3>
          <p class="text-2xl font-bold text-gray-900">68</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow">
          <h3 class="text-sm font-medium text-gray-500">Pending Invoices</h3>
          <p class="text-2xl font-bold text-gray-900">12</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow">
          <h3 class="text-sm font-medium text-gray-500">Monthly Revenue</h3>
          <p class="text-2xl font-bold text-gray-900">$25,000</p>
        </div>
      </div>
      
      <div class="bg-white p-6 rounded-lg shadow">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div class="space-y-4">
          <div class="flex items-center justify-between py-2 border-b">
            <span class="text-gray-700">New client added: Acme Corporation</span>
            <span class="text-sm text-gray-500">2 hours ago</span>
          </div>
          <div class="flex items-center justify-between py-2 border-b">
            <span class="text-gray-700">Invoice #1234 paid</span>
            <span class="text-sm text-gray-500">4 hours ago</span>
          </div>
          <div class="flex items-center justify-between py-2">
            <span class="text-gray-700">AMC contract renewed: Tech Solutions</span>
            <span class="text-sm text-gray-500">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class DashboardComponent {
  constructor() { }
}
