import { Component, OnInit } from '@angular/core';
import { BlogPost } from '../../../models/blog-post';
import { BlogService } from '../../../core/service/blog';
import { RouterModule } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';

interface BlogCategory {
  key: string;
  label: string;
}

@Component({
  standalone: true,
  selector: 'app-blog',
  imports: [RouterModule, DatePipe, CommonModule],
  templateUrl: './blog.html',
  styleUrl: './blog.scss'
})
export class Blog implements OnInit{
  posts: BlogPost[] = [];
  activeCategory = 'all';
  isLoading = false;
  hasMorePosts = false;

  categories: BlogCategory[] = [
    { key: 'all', label: 'All Posts' },
    { key: 'angular', label: 'Angular' },
    { key: 'frontend development', label: 'Frontend' },
    { key: 'mobile development', label: 'Mobile' },
    { key: 'backend development', label: 'Backend' },
    { key: 'ai', label: 'AI & ML' }
  ];

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  private loadPosts(): void {
    this.posts = this.blogService.getPosts();
    this.posts = [...this.posts];
    this.hasMorePosts = this.posts.length >= 6;
  }

  setActiveCategory(category: string): void {
    this.activeCategory = category;
    this.posts = this.blogService.getPostsByCategory(category);
  }

  loadMorePosts(): void {
    this.isLoading = true;
    // Simulate API call
    setTimeout(() => {
      this.isLoading = false;
      this.hasMorePosts = false;
    }, 2000);
  }

  trackPost(index: number, post: BlogPost): number {
    return post.id;
  }

  onImageError(event: any): void {
    event.target.src = 'assets/images/blog/default-blog-image.jpg';
  }
}
