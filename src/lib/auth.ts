import type { NextAuthOptions } from "next-auth";
import { backendUrl } from "@/lib/backend";
import CredentialsProvider from "next-auth/providers/credentials";

interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  role: string;
  accessToken: string;
}

interface LoginResponse {
  user: {
    id: string;
    full_name: string;
    email: string;
    role: string;
  };
  access_token: string;
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials): Promise<AuthenticatedUser | null> {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const res = await fetch(
            backendUrl("auth/login"),
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              signal: AbortSignal.timeout(10_000),
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
              }),
            }
          );

          if (!res.ok) {
            return null;
          }

          const data =
            (await res.json()) as LoginResponse;

          if (data.user.role !== "admin") return null;
          return {
            id: data.user.id,
            name: data.user.full_name,
            email: data.user.email,
            role: data.user.role,
            accessToken: data.access_token,
          };
        } catch {
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const authenticatedUser =
          user as typeof user & {
            accessToken?: string;
            role?: string;
          };

        token.accessToken =
          authenticatedUser.accessToken;

        token.role = authenticatedUser.role;
      }

      return token;
    },

    async session({ session, token }) {
      session.accessToken = token.accessToken as string;
      if (session.user) session.user.role = token.role as string;

      return session;
    },
  },

  pages: {
    signIn: "/admin/login",
    error: "/admin/login",
  },

  session: {
    strategy: "jwt",
    maxAge: 60 * 60,
  },

  cookies: {
    sessionToken: {
      name: "next-auth.session-token",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
      },
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};
