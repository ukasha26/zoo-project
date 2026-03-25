import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "./db";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const visitor = await db.visitor.findUnique({
          where: { email: credentials.email },
          include: { scanCard: true },
        });

        if (!visitor) return null;

        const passwordMatch = await bcrypt.compare(
          credentials.password,
          visitor.passwordHash
        );

        if (!passwordMatch) return null;

        // Update last login
        await db.visitor.update({
          where: { id: visitor.id },
          data: { lastLogin: new Date() },
        });

        return {
          id: visitor.id,
          name: visitor.fullName,
          email: visitor.email,
          role: visitor.role,
          scanCardId: visitor.scanCardId,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.scanCardId = (user as any).scanCardId;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.sub;
        (session.user as any).role = token.role;
        (session.user as any).scanCardId = token.scanCardId;
      }
      return session;
    },
  },
};
