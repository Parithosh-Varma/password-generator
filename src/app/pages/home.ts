import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  length = 20;
  upper = true;
  lower = true;
  digits = true;
  symbols = true;
  excludeAmbiguous = false;
  password = '';
  history: string[] = [];

  private readonly chars = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    digits: '0123456789',
    symbols: '!@#$%^&*()_-+=<>?',
  };
  private readonly ambiguous = /[0O1lI|`'"\\]/g;

  get strength(): number {
    let score = 0;
    if (this.length >= 12) score++;
    if (this.length >= 20) score++;
    let types = 0;
    if (this.upper) types++;
    if (this.lower) types++;
    if (this.digits) types++;
    if (this.symbols) types++;
    if (types >= 3) score++;
    if (types === 4) score++;
    return score;
  }

  get strengthLabel(): string {
    return ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'][this.strength] ?? 'Good';
  }

  generate(): void {
    let pool =
      (this.upper ? this.chars.upper : '') +
      (this.lower ? this.chars.lower : '') +
      (this.digits ? this.chars.digits : '') +
      (this.symbols ? this.chars.symbols : '');
    if (this.excludeAmbiguous) pool = pool.replace(this.ambiguous, '');
    if (!pool) return;
    const bytes = new Uint32Array(this.length);
    crypto.getRandomValues(bytes);
    this.password = Array.from(bytes, (b) => pool[b % pool.length]).join('');
    this.history = [this.password, ...this.history].slice(0, 5);
  }

  copyFromHistory(item: string): void {
    navigator.clipboard.writeText(item).catch(() => alert('Copy failed.'));
  }

  copy(): void {
    if (!this.password) return;
    navigator.clipboard.writeText(this.password).catch(() => alert('Copy failed.'));
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    // Ctrl/Cmd + G to generate new password
    if ((event.ctrlKey || event.metaKey) && event.key === 'g') {
      event.preventDefault();
      this.generate();
    }
    // Ctrl/Cmd + C to copy password (only when not in input)
    if ((event.ctrlKey || event.metaKey) && event.key === 'c' && !window.getSelection()?.toString()) {
      event.preventDefault();
      this.copy();
    }
  }
}