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

const country = "US";

// https://www.50states.com/areacodes/
/**
 * 
212 - 315 - 332
 */

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const { method, body } = req;
  console.log(`query method(${method}) ${JSON.stringify(body)}`);

  switch (method) {
    case "POST":
      let phoneNumbers = body.numbers;

      await phoneNumbers.forEach(async (i: any) => {
        console.log(`SID: ${i.sid} Num: ${i.phoneNumber}`);

        await client.incomingPhoneNumbers(i.sid).remove();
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
