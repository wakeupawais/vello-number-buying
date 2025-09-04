import { INCORRECT_LOGIN_CREDENTIALS, LOGIN_SUCCESS_MSG } from "@/constants/responseMessages";
import type { NextApiRequest, NextApiResponse } from "next";

type Data = {
  message: string,
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const { body } = req;
  const username = body.username;
  const password = body.password;

  if(req.method !== "POST") {
    res.status(405)
  }

  if(req.method === "POST") {
    try {
      if(
        username === process.env.USERNAME &&
        password === process.env.PASSWORD 
      ) {
        res.status(200).json({message: LOGIN_SUCCESS_MSG})
      } else {
        res.status(401).json({message: INCORRECT_LOGIN_CREDENTIALS})
      }
    } catch(e) {
      const error = e as Error
      res.status(500).json({ message: error.message })
    }
  }

}
