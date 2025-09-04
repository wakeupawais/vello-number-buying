import { getCustomerNames } from "@/services/firebaseServices";
import { NextApiRequest, NextApiResponse } from "next";

type Data = {
  message: string,
  data?: {
    

  } | null
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const { method } = req;

  if(method === "GET") {
    try {
      const getDoc = getCustomerNames()
      res.status(200).json({ message: 'Successfully Added', data: getDoc })
    } catch (e) {
      res.status(500).json({ message: "Error while getting data" })
    }
  }

}