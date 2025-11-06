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
      try {
        let phoneNumbers = body.numbers;

        if (!phoneNumbers || !Array.isArray(phoneNumbers) || phoneNumbers.length === 0) {
          return res.status(400).json({
            result: "Please provide an array of numbers with SIDs",
          });
        }

        // Use Promise.all instead of forEach to properly handle async operations
        await Promise.all(
          phoneNumbers.map(async (i: any) => {
            console.log(`SID: ${i.sid} Num: ${i.phoneNumber}`);
            await client.incomingPhoneNumbers(i.sid).remove();
          })
        );

        res.status(200).json({
          result: `Successfully deleted ${phoneNumbers.length} number(s)`,
        });
      } catch (error: any) {
        console.error("Delete error:", error);
        res.status(500).json({
          result: `Error deleting numbers: ${error.message}`,
        });
      }

      break;
    default:
      res.setHeader("Allow", ["GET", "POST"]);
      res.status(405).end(`Method ${method} Not Allowed`);
      break;
  }
}
