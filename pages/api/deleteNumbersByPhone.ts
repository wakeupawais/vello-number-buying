// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

const client = require("twilio")(accountSid, authToken);

type Data = {
  success?: boolean;
  deleted?: number;
  notFound?: string[];
  errors?: string[];
  result?: string;
};

// Helper function to normalize phone numbers
function normalizePhoneNumber(phoneNumber: string): string {
  // Remove all non-digit characters
  let cleaned = phoneNumber.replace(/\D/g, '');
  
  // If it starts with 1 and is 11 digits, remove the 1
  if (cleaned.length === 11 && cleaned.startsWith('1')) {
    cleaned = cleaned.substring(1);
  }
  
  // If it's 10 digits, add +1 prefix for Twilio lookup
  if (cleaned.length === 10) {
    return `+1${cleaned}`;
  }
  
  // If it already has +1, return as is
  if (cleaned.startsWith('1') && cleaned.length === 11) {
    return `+${cleaned}`;
  }
  
  // If it already starts with +, return as is
  if (phoneNumber.startsWith('+')) {
    return phoneNumber;
  }
  
  // Default: assume it's a 10-digit US number
  return `+1${cleaned}`;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const { method, body } = req;

  if (method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ result: "Method Not Allowed" });
  }

  try {
    const { phoneNumbers } = body;

    if (!phoneNumbers || !Array.isArray(phoneNumbers) || phoneNumbers.length === 0) {
      return res.status(400).json({
        result: "Please provide an array of phone numbers",
        success: false,
      });
    }

    // Get all phone numbers from Twilio account
    const allNumbers = await client.incomingPhoneNumbers.list();
    
    // Create a map of phone numbers to SIDs for quick lookup
    const phoneToSidMap = new Map<string, string>();
    allNumbers.forEach((num: any) => {
      phoneToSidMap.set(num.phoneNumber, num.sid);
    });

    const deleted: string[] = [];
    const notFound: string[] = [];
    const errors: string[] = [];

    // Process each phone number
    const deletePromises = phoneNumbers.map(async (phoneNumber: string) => {
      try {
        const normalized = normalizePhoneNumber(phoneNumber.trim());
        const sid = phoneToSidMap.get(normalized);

        if (!sid) {
          notFound.push(phoneNumber);
          return;
        }

        await client.incomingPhoneNumbers(sid).remove();
        deleted.push(phoneNumber);
      } catch (error: any) {
        errors.push(`${phoneNumber}: ${error.message}`);
      }
    });

    await Promise.all(deletePromises);

    const result = {
      success: deleted.length > 0,
      deleted: deleted.length,
      notFound: notFound,
      errors: errors.length > 0 ? errors : undefined,
      result: `Deleted ${deleted.length} number(s). ${notFound.length} not found.`,
    };

    res.status(200).json(result);
  } catch (error: any) {
    console.error("Delete error:", error);
    res.status(500).json({
      result: `Server Error: ${error.message}`,
      success: false,
    });
  }
}

