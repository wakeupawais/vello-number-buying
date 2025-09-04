// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const SIPTrunk = process.env.SIP_TRUNK;


const client = require("twilio")(accountSid, authToken);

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
  const { pageNum = 0, pSize = 10 } = req.query;
  console.log(
    `query method(${method}) => ${req.query} && page => ${pageNum} && pageSize => ${pSize} `
  );

  switch (method) {
    case "GET":
      await client.trunking.v1
        .trunks(SIPTrunk)
        .phoneNumbers 
        .list()
        // .page({ pageNumber: pageNum, pageSize: pSize })
        .then((phoneNumbers: any) => {
          let nums: any[] = [];
          // phoneNumbers["instances"].forEach((i: any) => {
          phoneNumbers.forEach((i: any) => {
            console.log(`SID: ${i.sid} Num: ${i.phoneNumber}`);
            const num = {
              sid: i.sid,
              phoneNumber: i.phoneNumber.substring(2, i.phoneNumber.length),
            };
            nums.push(num);
          });

          res.status(200).json({
            result: "Found all bought numbers in the account",
            numbersList: nums,
          });
        })
        .catch((error: any) => {
          // You can implement your fallback code here
          console.log(error);
          res.status(500).json({
            result: "Server Error " + error.message,
            numbersList: [],
          });
        });

      break;
    default:
      res.setHeader("Allow", ["GET"]);
      res.status(405).end(`Method ${method} Not Allowed`);
      break;
  }
}
