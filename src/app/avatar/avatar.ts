// avatar.component.ts
import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span 
      [class]="getAvatarClasses()"
      [attr.data-testid]="'avatar'"
    >
      <img
        #avatarImage
        *ngIf="src && !imageError"
        [src]="src"
        [alt]="alt"
        [class]="getImageClasses()"
        (load)="onImageLoad()"
        (error)="onImageError()"
      />
      <span
        *ngIf="!src || imageError"
        [class]="getFallbackClasses()"
      >
        <ng-content></ng-content>
      </span>
    </span>
  `,
  styleUrls: ['./avatar.css']
})
export class AvatarComponent implements OnInit {
  @Input() src?: string;
  @Input() alt?: string;
  @Input() className?: string;
  @Input() imageClassName?: string;
  @Input() fallbackClassName?: string;

  @ViewChild('avatarImage') avatarImageRef?: ElementRef<HTMLImageElement>;

  imageError = false;
  imageLoaded = false;

  ngOnInit() {
    if (this.src) {
      this.preloadImage();
    }
  }

  private preloadImage() {
    const img = new Image();
    img.onload = () => {
      this.imageLoaded = true;
      this.imageError = false;
    };
    img.onerror = () => {
      this.imageError = true;
      this.imageLoaded = false;
    };
    img.src = this.src!;
  }

  onImageLoad() {
    this.imageLoaded = true;
    this.imageError = false;
  }

  onImageError() {
    this.imageError = true;
    this.imageLoaded = false;
  }

  getAvatarClasses(): string {
    const baseClasses = 'relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full';
    return this.className ? `${baseClasses} ${this.className}` : baseClasses;
  }

  getImageClasses(): string {
    const baseClasses = 'aspect-square h-full w-full';
    return this.imageClassName ? `${baseClasses} ${this.imageClassName}` : baseClasses;
  }

  getFallbackClasses(): string {
    const baseClasses = 'flex h-full w-full items-center justify-center rounded-full bg-muted';
    return this.fallbackClassName ? `${baseClasses} ${this.fallbackClassName}` : baseClasses;
  }
}