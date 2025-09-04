// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";
import Twilio from "twilio/lib/rest/Twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const SIPTrunk = process.env.SIP_TRUNK;


const client: Twilio = require("twilio")(accountSid, authToken);

type Data = {
  numbersList: any[];
  noParams?: string;
  result?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const { method } = req;
  const { page = 0, pageSize = 10 } = req.query;
  console.log(
    `query method(${method}) => ${req.query} && page => ${page} && pageSize => ${pageSize} `
  );

  switch (method) {
    case "GET":
      try {
        
        const listOfNumbers =  await client.incomingPhoneNumbers.list({ pageSize: 20 })

        const nums: any[] = listOfNumbers.map((i: any) => {
          console.log(`SID: ${i.sid} Num: ${i.phoneNumber}`);
          const num = {
            sid: i.sid,
            phoneNumber: i.phoneNumber.substring(2, i.phoneNumber.length),
            dateCreated: i.dateCreated,
          };
          return num;
        });

        res.status(200).json({
          result: "Found all active numbers in the account",
          numbersList: nums,
        });
      } catch(error: any) {
        // You can implement your fallback code here
        console.log(error);
        res.status(500).json({
          result: "Server Error " + error.message,
          numbersList: [],
        });
      }

      break;
    default:
      res.setHeader("Allow", ["GET"]);
      res.status(405).end(`Method ${method} Not Allowed`);
      break;
  }
}
