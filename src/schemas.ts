import { z } from 'zod';

export const userSchema = z.object({
    name: z.string().min(1),
    email: z.email(),
    password: z.string().min(1)
})

export const registerFormSchema = userSchema.pick({
    name: true,
    email: true,
    password: true
})

export const loginFormSchema = userSchema.pick({
    email: true,
    password: true
})

export const blogFormSchema = z.object({
    name: z.string().min(1),
    categoryId: z.string().min(1),
    color: z.string().min(1)
})

export const postFormSchema = z.object({
    name: z.string().min(1),
    blogId: z.string().min(1),
    content: z.string().min(1)
})

export const categorySchema = z.object({
        primaryColor: z.string(),
        secondaryColor: z.string(),
        name: z.string()
    })

export const blogSchema = z.object({
    name: z.string(),
    color: z.string(),
    category: categorySchema.optional()
  })

export const blogWithoutCategory = z.object({
    name: z.string(),
  })


export const postSchema = z.object({
  id: z.string(),
  name: z.string(),
  content: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  opened: z.boolean(),
  blogId: z.string(),
  blog: blogSchema
})

export const postWithoutBlogCategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  content: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  opened: z.boolean(),
  blogId: z.string(),
  blog: blogWithoutCategory
})

export type  User = {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    email: string;
    emailVerified: boolean;
    name: string;
    image?: string | null | undefined;
    lastMarkedAllReadAt: Date | null | undefined;
}

export type PostWithoutBlogCategory = z.infer<typeof postWithoutBlogCategorySchema>
export type Post = z.infer<typeof postSchema>
export type Category = z.infer<typeof categorySchema>