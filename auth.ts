
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [Google],
    callbacks: {
        async jwt({ token, user }) {
            if (user?.id) {
                token.userId = user.id;
            }

            return token;
        },
        async session({ session, token }) {
            if (session.user && token.userId) {
                session.user.id = String(token.userId);
            }

            return session;
        },
    },
});
