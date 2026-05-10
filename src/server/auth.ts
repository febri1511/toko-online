import CredentialsProvider from 'next-auth/providers/credentials';
import { prisma } from './prisma';
import { verifyPassword } from './hash';
import type { AuthOptions } from 'next-auth';

// NextAuth config
export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      // authorize is called on login
      async authorize(credentials) {
        const email = credentials?.email?.trim().toLowerCase();
        const password = credentials?.password;
        if (!email || !password) throw new Error('Email and password required');
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user || !user.passwordHash) throw new Error('No user found');
        const valid = await verifyPassword(password, user.passwordHash);
        if (!valid) throw new Error('Invalid password');
        // Return minimal user object for session
        return { id: user.id, name: user.name, email: user.email, role: user.role };
      },
    })
  ],
  session: {
    strategy: 'jwt' as const,
  },
  callbacks: {
    session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role;
      }
      return token;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login', // error redir
    newUser: '/', // optionally tweak
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
};

