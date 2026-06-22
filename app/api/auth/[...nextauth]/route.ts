import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import type { NextAuthOptions } from "next-auth";
const authOptions:NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "login with emaiil",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "johnsnow@gmail.com" },
        password: { label: "Password", type: "password", placeholder: "*******" },
      },
      async authorize(credentials, req) {
        // get data from the fields
        const email = credentials?.email;
        let password = credentials?.password;

        // check is the user real by doing a db call

        // for example it returned a user like this
        const user = {
          id: "1",
          email: "nischay@gmail.com",
        };

        if (user) {
          console.log(user);
		          // Any object returned will be saved in `user` property of the JWT
          return user;
        } else {
          //  you have to return null if the user dosen't exists in the db so an error can be displayed
          return null;

          // You can also Reject this callback with an Error thus the user will be sent to the error page with the error message as a query parameter
        }
      },
    }),
  ],
  secret:process.env.NEXTAUTH_SECRET
}

 const handler = NextAuth(authOptions)



export { handler as GET, handler as POST };
