import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogService } from '../../../core/service/blog';
import { BlogPost, TableOfContentsItem } from '../../../models/blog-post';
import { CommonModule, DatePipe, Location } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { SanitizeHtmlPipe } from "../../../core/pipe/sanitizeHtmlPipe";

@Component({
  selector: 'app-blog-post',
  imports: [DatePipe, CommonModule, SanitizeHtmlPipe],
  templateUrl: './blog-post.html',
  styleUrl: './blog-post.scss'
})
export class BlogPostComponent implements OnInit{
  post?: BlogPost;
  relatedPosts: BlogPost[] = [];
  previousPost?: BlogPost;
  nextPost?: BlogPost;
  tableOfContents: TableOfContentsItem[] = [];
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private blogService: BlogService,
    private meta: Meta,
    private title: Title
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.loadPost(id);
    });
  }

  ngOnDestroy(): void {
    // Clean up meta tags
    this.meta.removeTag('name="description"');
    this.meta.removeTag('property="og:title"');
    this.meta.removeTag('property="og:description"');
  }

  private loadPost(id: number): void {
    this.isLoading = true;
    
    // Simulate loading delay
    setTimeout(() => {
      this.post = this.blogService.getPostById(id);
      
      if (this.post) {
        this.blogService.incrementViews(id);
        this.setupSEO();
        this.loadRelatedContent();
        this.generateTableOfContents();
      }
      
      this.isLoading = false;
    }, 800);
  }

  private setupSEO(): void {
    if (!this.post) return;

    this.title.setTitle(`${this.post.title} | Beautero KENNE Blog`);
    this.meta.updateTag({ name: 'description', content: this.post.excerpt });
    this.meta.updateTag({ property: 'og:title', content: this.post.title });
    this.meta.updateTag({ property: 'og:description', content: this.post.excerpt });
    this.meta.updateTag({ property: 'og:image', content: this.post.featuredImage });
  }

  private loadRelatedContent(): void {
    if (!this.post) return;

    this.relatedPosts = this.blogService.getRelatedPosts(this.post.id);
    
    // Load previous and next posts (simplified)
    const allPosts = this.blogService.getPosts();
    const currentIndex = allPosts.findIndex(p => p.id === this.post!.id);
    
    if (currentIndex > 0) {
      this.previousPost = allPosts[currentIndex - 1];
    }
    
    if (currentIndex < allPosts.length - 1) {
      this.nextPost = allPosts[currentIndex + 1];
    }
  }

  private generateTableOfContents(): void {
    if (!this.post) return;

    // Parse headings from content
    const parser = new DOMParser();
    const doc = parser.parseFromString(this.post.content, 'text/html');
    const headings = doc.querySelectorAll('h2, h3, h4');

    this.tableOfContents = Array.from(headings).map(heading => ({
      id: heading.id || '',
      title: heading.textContent || '',
      level: parseInt(heading.tagName.charAt(1))
    }));
  }

  goBack(): void {
    this.location.back();
  }

  likePost(): void {
    if (this.post) {
      this.blogService.likePost(this.post.id);
      // Update local post object
      this.post.isLiked = !this.post.isLiked;
      this.post.likes = (this.post.likes || 0) + (this.post.isLiked ? 1 : -1);
    }
  }

  shareOnTwitter(): void {
    if (!this.post) return;
    const text = `Check out this article: ${this.post.title}`;
    const url = window.location.href;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
  }

  shareOnLinkedIn(): void {
    if (!this.post) return;
    const url = window.location.href;
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
  }

  copyLink(): void {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      // show a toast notification here
      console.log('Link copied to clipboard');
    });
  }
}
