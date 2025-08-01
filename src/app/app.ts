import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [
    CommonModule
  ]
})
export class App {
  title = 'my-angular-app';
  
  // Test dynamic class generation - Content scanning should pick these up
  buttonClasses = 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-2 px-4 rounded-full transform transition-all duration-300 hover:scale-105';
  
  cardClasses = 'bg-card text-card-foreground border border-border rounded-lg shadow-lg p-6';
  
  inputClasses = 'border-input bg-background text-foreground focus:ring-ring focus:border-ring';
  
  // Test conditional classes
  getStatusClass(status: string): string {
    const statusClasses = {
      'success': 'bg-green-100 text-green-800 border-green-200',
      'error': 'bg-destructive text-destructive-foreground border-destructive',
      'warning': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'info': 'bg-blue-100 text-blue-800 border-blue-200'
    };
    return statusClasses[status as keyof typeof statusClasses] || 'bg-muted text-muted-foreground';
  }
  
  // Test array of classes that should be scanned
  testClasses = [
    'prose prose-lg max-w-none', // typography plugin classes
    'form-input form-select form-checkbox', // forms plugin classes
    'ring-2 ring-offset-2 ring-ring',
    'test-plugin-class', // custom plugin class
    'test-component-class' // component class
  ];
  
  // Dynamic utility combinations
  gridClasses = 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4';
  
  isDarkMode = false;
  
  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    document.documentElement.classList.toggle('dark');
  }
}