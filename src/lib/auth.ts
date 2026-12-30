import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";

const client = new MongoClient(process.env.DB_URL as string);
const db = client.db('hemo');

export const auth = betterAuth({

  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },

  }, 

  user: {
    additionalFields: {
      role: { type: 'string', input: true, defaultValue: 'donor'},
      isBlocked: { type: 'boolean', input: true, defaultValue: false },
      status: {type: 'boolean', input: true, defaultValue: true},
      district: { type: 'string', input: true, defaultValue: '' },
      upazila: { type: 'string', input: true, defaultValue: '' }
    }
  },

  plugins: [
    jwt({
      jwt: {
        expirationTime: "20m",
        definePayload: ({user}) => ({
          role: user.role,
          email: user.email
        })
      } 
    }),
    nextCookies()
  ],

  database: mongodbAdapter(db, {
    client,
  }),
});