// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const SIPTrunk = process.env.SIP_TRUNK;

// console.log(`SID: ${accountSid} Auth:${authToken} SIPTrunk: ${SIPTrunk}`);

const client = require("twilio")(accountSid, authToken);

type Data = {
  numbersList?: any[];
  noParams?: string;
  result?: string;
};

// https://www.50states.com/areacodes/
/**
 * 
212 - 315 - 332
 */

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const { method, body, query } = req;
  
  const phoneNumberNotToDelete = `+1${query.phoneNumberNotToDelete}`;

  switch (method) {
    case "GET":
      const listOfNumbers =  await client.incomingPhoneNumbers.list({ pageSize: 20 })

      await listOfNumbers.forEach(async (i: any) => {
        // console.log(`SID: ${i.sid} Num: ${i.phoneNumber}`);
        if(i.phoneNumber !== phoneNumberNotToDelete) {
          await client.incomingPhoneNumbers(i.phoneNumber).remove();
        }
      });

      res.status(200).json({
        result: "Successfully Deleted numbers",
      });

      break;
    default:
      res.setHeader("Allow", ["GET", "POST"]);
      res.status(405).end(`Method ${method} Not Allowed`);
      break;
  }
}
