"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { registerFormSchema, loginFormSchema } from "@/src/schemas";
import { redirect } from "next/navigation";

export const signUp = async (prevState: unknown, formData: FormData) => {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password')
  }

  const result = registerFormSchema.safeParse(data)

  if (!result.data) {
    return {
      errors: result.error.issues.map(e => e.message),
      success: ''
    }
  }

  const { name, email, password } = result.data

  const user = await auth.api.signUpEmail({
    body: {
      email,
      password,
      name,
    },
  });

  //return result;
  return {
    errors: [],
    success: 'User created correctly'
  }
};

export const signIn = async (prevState: unknown, formData: FormData) => {
  const data = {
    email: formData.get('email'),
    password: formData.get('password')
  }

  const result = loginFormSchema.safeParse(data)

  if (!result.data) {
    return {
      errors: result.error.issues.map(e => e.message),
      success: ''
    }
  }

  try {
    const { email, password } = result.data
    await auth.api.signInEmail({
      body: {
        email,
        password,
      },
    })
  } catch (error: any) {
    if (error.body.message) {
      return {
        errors: [error.body.message],
        success: ''
      }
    }
  }

  redirect('/')
};

export const signOut = async () => {
  const result = await auth.api.signOut({ headers: await headers() });
  return result;
};

export const validateUser = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
    
  })
  return session?.user
}