import { 
  quotations, 
  contactMessages,
  blogPosts,
  type Quotation, 
  type InsertQuotation,
  type ContactMessage,
  type InsertContactMessage,
  type BlogPost,
  type InsertBlogPost
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  createQuotation(quotation: InsertQuotation): Promise<Quotation>;
  getQuotations(): Promise<Quotation[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  getBlogPosts(category?: string): Promise<BlogPost[]>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
}

export class DatabaseStorage implements IStorage {
  async createQuotation(insertQuotation: InsertQuotation): Promise<Quotation> {
    const [quotation] = await db
      .insert(quotations)
      .values(insertQuotation)
      .returning();
    return quotation;
  }

  async getQuotations(): Promise<Quotation[]> {
    return await db.select().from(quotations).orderBy(quotations.createdAt);
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const [message] = await db
      .insert(contactMessages)
      .values(insertMessage)
      .returning();
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return await db.select().from(contactMessages).orderBy(contactMessages.createdAt);
  }

  async getBlogPosts(category?: string): Promise<BlogPost[]> {
    const query = db.select().from(blogPosts);
    
    if (category) {
      return await query.where(eq(blogPosts.category, category)).orderBy(desc(blogPosts.publishedAt));
    }
    
    return await query.orderBy(desc(blogPosts.publishedAt));
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
    return post;
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const [post] = await db
      .insert(blogPosts)
      .values(insertPost)
      .returning();
    return post;
  }
}

export const storage = new DatabaseStorage();
