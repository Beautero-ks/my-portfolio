import { Component } from '@angular/core';
import { socialMediaLinks } from '../../../data';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { filter, map, mergeMap } from 'rxjs/operators';
import { Theme } from '../../core/service/theme';
import { Meta, Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  // socialLinks = socialMediaLinks;
  // currentYear: number = new Date().getFullYear();

   private destroy$ = new Subject<void>();
  
  title = 'beauterofolio';
  currentYear = new Date().getFullYear();
  showScrollToTop = false;
  latestPosts: any[] = [];

  constructor(
    private themeService: Theme,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private meta: Meta,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.initializeApp();
    this.trackScrollPosition();
    this.trackRouteChanges();
    this.loadLatestPosts();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeApp(): void {
    document.documentElement.classList.add('scroll-smooth');
    this.initializeTheme();
  }

  private initializeTheme(): void {
    const isDark = this.themeService.isDarkModeActive();
    document.documentElement.classList.toggle('dark', isDark);
  }

  private trackScrollPosition(): void {
    window.addEventListener('scroll', () => {
      this.showScrollToTop = window.pageYOffset > 300;
    });
  }

  private trackRouteChanges(): void {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        map(() => this.activatedRoute),
        map(route => {
          while (route.firstChild) route = route.firstChild;
          return route;
        }),
        mergeMap(route => route.data)
      )
      .subscribe((data: any) => {
        // Update meta description from route data
        if (data.description) {
          this.updateMetaDescription(data.description);
        }
        
        // Scroll to top on route change
        window.scrollTo(0, 0);
      });
  }

  private updateMetaDescription(description: string): void {
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:description', content: description });
  }

  private loadLatestPosts(): void {
    
    this.latestPosts = [
      {
        id: 1,
        title: 'Getting Started with Angular 18: New Features and Improvements',
        date: new Date('2024-11-15')
      },
      {
        id: 2,
        title: 'Building AI-Powered Mobile Apps with React Native',
        date: new Date('2024-11-10')
      },
      {
        id: 3,
        title: 'Spring Boot Microservices: Best Practices and Patterns',
        date: new Date('2024-11-05')
      }
    ];
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}
