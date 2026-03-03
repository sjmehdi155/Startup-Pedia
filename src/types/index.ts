export interface Article {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  image: string;
  excerpt: string;
  content: string;
}

export interface Video {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  description: string;
}

export interface Instructor {
  name: string;
  title: string;
  image: string;
  bio: string;
  expertIn: string[];
  fluentIn: string[];
  education: string[];
  experience: string[];
}

export interface Course {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  rating: number;
  reviews: number;
  author: string;
  date: string;
  enrollmentCount: number;
  description: string;
  objectives: string[];
  requirements: string[];
  modules: {
    title: string;
    lessons: string[];
  }[];
  instructor: Instructor;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  price: string;
  description: string;
  rating: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  bio: string;
  socials: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
  stats: {
    coursesCompleted: number;
    articlesRead: number;
    startupsFollowed: number;
  };
}
