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
  const { method } = req;
  const { count, areaCode } = req.query;
  console.log(
    `query method(${method}) => ${req.query} && count => ${count} && areaCode => ${areaCode} `
  );

  switch (method) {
    case "GET":
      if (!count || !areaCode || count === "0") {
        await client
          .availablePhoneNumbers(country)
          .local.list({ areaCode: 510, limit: 20 })
          .then((mobile: any) => {
            let nums: any[] = [];
            mobile.forEach((m: any) => {
              console.log(m.phoneNumber);
              nums.push(m.phoneNumber.substring(2, m.phoneNumber.length));
            });

            res.status(404).json({
              result:
                "Provide count & areaCodes to buy numbers, some available nums bellow,",
              numbersList: nums,
            });
          });
      } else {
        // search for available phone numbers
        await client
          .availablePhoneNumbers(country)
          .local.list({
            limit: Number(count),
            areaCode: Number(areaCode),
          })
          .then(async (mobile: any) => {
            let nums: any[] = [];

            mobile.forEach((m: any) => {
              // console.log(m.phoneNumber);
              nums.push(m.phoneNumber.substring(2, m.phoneNumber.length));
            });

            if (mobile.length == 0) {
              res.status(200).json({
                result: "No numbers found in this area code",
                numbersList: nums,
              });
            } else {
              // Provision (buy) all phone numbers found above
              await Promise.all(
                mobile.map(async (m: any) => {
                  console.log(`nums: ${m.phoneNumber}`);

                  await client.incomingPhoneNumbers
                    .create({
                      phoneNumber: m.phoneNumber,
                      capabilities: { sms: false },
                    })
                    .then(async (incoming_phone_number: any) => {
                      console.log(
                        `Bought Num (${m.phoneNumber}) Sid: ${incoming_phone_number.sid}`
                      );

                      // Configure bought numbers to this SIP trunk
                      await client.trunking.v1
                        .trunks(SIPTrunk)
                        .phoneNumbers.create({
                          phoneNumberSid: incoming_phone_number.sid,
                        })
                        .then((phone_number: any) =>
                          console.log(
                            `Num: ${phone_number.sid} assigned to SIP Trunk: ${SIPTrunk}`
                          )
                        );
                    });
                })
              ).then((result) => {
                console.log(`Result: ${result}`);

                res.status(200).json({
                  result:
                    "Success: Bought & Assigned numbers found bellow, to configured SIP Trunk",
                  numbersList: nums,
                });
              });
            }
          });
      }

      // ----------------------------------------------------------------
      break;
    case "POST":
      // const { todo, completed } = req.body;
      // todos.push({
      //   id: todos.length + 1,
      //   todo,
      //   completed,
      // });
      res.status(500);
      break;
    default:
      res.setHeader("Allow", ["GET", "POST"]);
      res.status(405).end(`Method ${method} Not Allowed`);
      break;
  }
}
