import coursesData from '@/data/courses.json';
import articlesData from '@/data/articles.json';
import productsData from '@/data/products.json';
import videosData from '@/data/videos.json';
import userData from '@/data/user.json';
import { Course, Article, Product, Video, User } from '@/types';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
    getCourses: async (): Promise<Course[]> => {
        await delay(100);
        return coursesData as unknown as Course[];
    },
    getArticles: async (): Promise<Article[]> => {
        await delay(100);
        return articlesData as unknown as Article[];
    },
    getProducts: async (): Promise<Product[]> => {
        await delay(100);
        return productsData as unknown as Product[];
    },
    getVideos: async (): Promise<Video[]> => {
        await delay(100);
        return videosData as unknown as Video[];
    },
    getUser: async (): Promise<User> => {
        await delay(100);
        return userData as unknown as User;
    }
};
