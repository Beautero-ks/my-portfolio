import { Injectable } from '@angular/core';
import { BlogPost } from '../../models/blog-post';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private postsSubject = new BehaviorSubject<BlogPost[]>([]);
  public posts$ = this.postsSubject.asObservable();

  private samplePosts: BlogPost[] = [
    {
      id: 1,
      title: 'Getting Started with Angular 18: New Features and Improvements',
      excerpt: 'Explore the latest features in Angular 18, including improved performance, new control flow syntax, and enhanced developer experience.',
      content: `
        <h2 id="introduction">Introduction</h2>
        <p>Angular 18 brings exciting new features and improvements that make development more efficient and enjoyable. In this comprehensive guide, we'll explore the most important updates and how they can benefit your projects.</p>

        <h2 id="control-flow">New Control Flow Syntax</h2>
        <p>One of the most significant changes in Angular 18 is the introduction of a new control flow syntax that replaces structural directives with a more intuitive approach.</p>

        <h3 id="if-statements">@if Statements</h3>
        <p>The new @if syntax provides a cleaner way to conditionally render content:</p>
        <pre><code>@if (user.isLoggedIn) {
          <div>Welcome back, {{user.name}}!</div>
        } @else {
          <div>Please log in to continue</div>
        }</code></pre>

        <h3 id="for-loops">@for Loops</h3>
        <p>Iterating over collections is now more straightforward:</p>
        <pre><code>@for (item of items; track item.id) {
          <div>{{item.name}}</div>
        }</code></pre>

        <h2 id="performance">Performance Improvements</h2>
        <p>Angular 18 introduces several performance optimizations, including improved change detection and better tree-shaking capabilities.</p>

        <h2 id="conclusion">Conclusion</h2>
        <p>These new features make Angular development more productive and enjoyable. Start experimenting with Angular 18 in your next project!</p>
      `,
      date: new Date('2024-11-15'),
      author: 'Beautero KENNE',
      category: 'Angular',
      tags: ['Angular', 'TypeScript', 'Web Development', 'Frontend'],
      featuredImage: 'assets/images/blog/angular-18.jpg',
      readingTime: 8,
      views: 1250,
      likes: 89,
      isLiked: false,
      status: 'published'
    },
    {
      id: 2,
      title: 'Building AI-Powered Mobile Apps with React Native',
      excerpt: 'Learn how to integrate machine learning models into React Native applications for intelligent mobile experiences.',
      content: `
        <h2 id="introduction">Introduction</h2>
        <p>Artificial Intelligence is transforming mobile app development. Learn how to integrate AI capabilities into your React Native applications.</p>

        <h2 id="setup">Setting Up the Environment</h2>
        <p>First, we need to set up our development environment with the necessary tools and libraries for AI integration.</p>

        <h2 id="tensorflow">TensorFlow.js Integration</h2>
        <p>TensorFlow.js allows us to run machine learning models directly in mobile applications.</p>

        <h2 id="examples">Practical Examples</h2>
        <p>We'll build a plant disease detection app using computer vision models.</p>

        <h2 id="deployment">Deployment Considerations</h2>
        <p>Learn about optimizing AI models for mobile deployment and performance considerations.</p>
      `,
      date: new Date('2024-11-10'),
      author: 'Beautero KENNE',
      category: 'Mobile Development',
      tags: ['React Native', 'AI', 'TensorFlow', 'Mobile', 'Machine Learning'],
      featuredImage: 'assets/images/blog/react-native-ai.jpg',
      readingTime: 12,
      views: 987,
      likes: 72,
      isLiked: true,
      status: 'published'
    },
    {
      id: 3,
      title: 'Spring Boot Microservices: Best Practices and Patterns',
      excerpt: 'Comprehensive guide to building scalable microservices architecture with Spring Boot, including security, monitoring, and deployment.',
      content: `
        <h2 id="introduction">Introduction</h2>
        <p>Microservices architecture has become the standard for building scalable, maintainable applications. Learn the best practices for Spring Boot microservices.</p>

        <h2 id="architecture">Architecture Design</h2>
        <p>Understanding the key principles of microservices architecture and how to apply them with Spring Boot.</p>

        <h2 id="security">Security Considerations</h2>
        <p>Implementing JWT authentication, OAuth2, and service-to-service communication security.</p>

        <h2 id="monitoring">Monitoring and Observability</h2>
        <p>Setting up comprehensive monitoring with Micrometer, Prometheus, and Grafana.</p>

        <h2 id="deployment">Docker and Kubernetes Deployment</h2>
        <p>Best practices for containerizing and orchestrating Spring Boot microservices.</p>
      `,
      date: new Date('2024-11-05'),
      author: 'Beautero KENNE',
      category: 'Backend Development',
      tags: ['Spring Boot', 'Microservices', 'Java', 'Docker', 'Kubernetes'],
      featuredImage: 'assets/images/blog/spring-boot-microservices.jpg',
      readingTime: 15,
      views: 1456,
      likes: 123,
      isLiked: false,
      status: 'published'
    }
  ];

  constructor() {
    this.postsSubject.next(this.samplePosts);
  }

  getPosts(): BlogPost[] {
    return this.samplePosts.filter(post => post.status === 'published');
  }

  getPostById(id: number): BlogPost | undefined {
    return this.samplePosts.find(post => post.id === id && post.status === 'published');
  }

  getPostsByCategory(category: string): BlogPost[] {
    if (category === 'all') {
      return this.getPosts();
    }
    return this.getPosts().filter(post =>
      post.category.toLowerCase() === category.toLowerCase()
    );
  }

  getRelatedPosts(currentPostId: number, limit: number = 2): BlogPost[] {
    const currentPost = this.getPostById(currentPostId);
    if (!currentPost) return [];

    return this.getPosts()
      .filter(post =>
        post.id !== currentPostId &&
        (post.category === currentPost.category ||
         post.tags.some(tag => currentPost.tags.includes(tag)))
      )
      .slice(0, limit);
  }

  likePost(postId: number): void {
    const post = this.samplePosts.find(p => p.id === postId);
    if (post) {
      post.isLiked = !post.isLiked;
      post.likes = (post.likes || 0) + (post.isLiked ? 1 : -1);
      this.postsSubject.next(this.samplePosts);
    }
  }

  incrementViews(postId: number): void {
    const post = this.samplePosts.find(p => p.id === postId);
    if (post) {
      post.views = (post.views || 0) + 1;
      this.postsSubject.next(this.samplePosts);
    }
  }
}
