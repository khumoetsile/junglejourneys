import { type User, type InsertUser, type Enquiry, type InsertEnquiry, type Newsletter, type InsertNewsletter } from "@shared/schema";
import { randomUUID } from "crypto";

// Contact interface for contact form submissions
export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  preferredContact: "email" | "phone" | "whatsapp";
  createdAt: Date;
}

export interface InsertContact {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  preferredContact: "email" | "phone" | "whatsapp";
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Enquiry methods
  createEnquiry(enquiry: InsertEnquiry): Promise<Enquiry>;
  getAllEnquiries(): Promise<Enquiry[]>;
  getEnquiryById(id: string): Promise<Enquiry | undefined>;
  
  // Newsletter methods
  createNewsletterSubscription(subscription: InsertNewsletter): Promise<Newsletter>;
  getAllNewsletterSubscriptions(): Promise<Newsletter[]>;
  getNewsletterSubscriptionByEmail(email: string): Promise<Newsletter | undefined>;
  
  // Contact methods
  createContact(contact: InsertContact): Promise<Contact>;
  getAllContacts(): Promise<Contact[]>;
  getContactById(id: string): Promise<Contact | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private enquiries: Map<string, Enquiry>;
  private newsletters: Map<string, Newsletter>;
  private contacts: Map<string, Contact>;

  constructor() {
    this.users = new Map();
    this.enquiries = new Map();
    this.newsletters = new Map();
    this.contacts = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Enquiry methods
  async createEnquiry(insertEnquiry: InsertEnquiry): Promise<Enquiry> {
    const id = randomUUID();
    const enquiry: Enquiry = {
      ...insertEnquiry,
      phone: insertEnquiry.phone || null,
      groupSize: insertEnquiry.groupSize || null,
      preferredDates: insertEnquiry.preferredDates || null,
      interests: insertEnquiry.interests ? insertEnquiry.interests as string[] : null,
      destinations: insertEnquiry.destinations ? insertEnquiry.destinations as string[] : null,
      specialNotes: insertEnquiry.specialNotes || null,
      sendGuide: insertEnquiry.sendGuide || null,
      id,
      createdAt: new Date(),
      status: "pending"
    };
    this.enquiries.set(id, enquiry);
    return enquiry;
  }

  async getAllEnquiries(): Promise<Enquiry[]> {
    return Array.from(this.enquiries.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getEnquiryById(id: string): Promise<Enquiry | undefined> {
    return this.enquiries.get(id);
  }

  // Newsletter methods
  async createNewsletterSubscription(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    // Check if email already exists
    const existing = await this.getNewsletterSubscriptionByEmail(insertNewsletter.email);
    if (existing) {
      throw new Error("Email address is already subscribed to our newsletter");
    }

    const id = randomUUID();
    const newsletter: Newsletter = {
      ...insertNewsletter,
      id,
      subscribedAt: new Date(),
      status: "active"
    };
    this.newsletters.set(id, newsletter);
    return newsletter;
  }

  async getAllNewsletterSubscriptions(): Promise<Newsletter[]> {
    return Array.from(this.newsletters.values()).sort(
      (a, b) => b.subscribedAt.getTime() - a.subscribedAt.getTime()
    );
  }

  async getNewsletterSubscriptionByEmail(email: string): Promise<Newsletter | undefined> {
    return Array.from(this.newsletters.values()).find(
      (newsletter) => newsletter.email.toLowerCase() === email.toLowerCase()
    );
  }

  // Contact methods
  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      createdAt: new Date()
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getAllContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getContactById(id: string): Promise<Contact | undefined> {
    return this.contacts.get(id);
  }
}

export const storage = new MemStorage();
