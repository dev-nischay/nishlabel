import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import type {  NextAuthOptions } from "next-auth";
import { prisma } from "@/prisma/db";
import bcrypt from "bcrypt"



export const authOptions:NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "login with emaiil",
      

      credentials: {
        email: { label: "Email", type: "email", placeholder: "johnsnow@gmail.com" },
        password: { label: "Password", type: "password", placeholder: "*******" },
      },


      async authorize(credentials, req) {
        const email = credentials?.email;
        const password = credentials?.password;


        const user = await prisma.user.findUnique({where:{email}})

        if (user && email && password) {
          
           const compare = await bcrypt.compare(password,user.password)

            if(!compare){
              // show incorect password errir 
              return null
            }


           return {
            userId:user.id,
            id:String(user.id),
            name: user.username,
            email: user.email,
            username:user.username
          };


          

        } else {
          return null;
        }
         

      },

      
  
    },
    
  ),


  ],

  secret:process.env.NEXTAUTH_SECRET,
  callbacks:{

    async jwt({token,user}) {

      if(user){
        token.email = user.email!
        token.name = user.name
        token.userId = user.userId
      }
        
        return token
    },

    async session({session,token}) {

      if(token && token.username && token.userId){
        session.user = {
          ...session.user,
          userId:token.userId,
          username:token.username
        }
      }
      return session
    },

    async redirect({baseUrl}) {
        return `${baseUrl}/`
    },
    
  }
  
}

 const handler = NextAuth(authOptions)



export { handler as GET, handler as POST };
