

import twilio from "twilio";

const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const normalizePhone = (phone) => {
  if (!phone) return null;
  let cleaned = phone
    .toString()
    .trim()
    .replace(/\s+/g, "")
    .replace(/[^\d+]/g, "");

  if (cleaned.startsWith("+251")) return cleaned;
  if (cleaned.startsWith("251")) return "+" + cleaned;
  if (cleaned.startsWith("0")) return "+251" + cleaned.slice(1);
  if (cleaned.length === 9) return "+251" + cleaned;
  return null;
};

//  MINIMIZED Amharic messages
// Signature now expects bloodType as the 4th argument
const generateSMSTemplate = (
  donorName,
  donationId,
  isReactive,
  bloodType, // <--- Correct 4th argument
  reactiveTests = []
) => {
  const name = (donorName?.split(" ")[0] || "ደም ለጋሽ").slice(0, 8);
  const type = bloodType || "NA";
  const typeDisplay = `(${type})`;

  if (!isReactive) {
    // SAFE Result (Minimized): [Name] ([Type]): Your blood is safe. D/Birhan B/Bank
    return `ሰላም ${name} እናመሰግናለን።\nየደምዎ አይነት ${typeDisplay}፡ ደምዎ ደህና ነው፡፡\nደ/ብርሃን ደ/ባንክ`;
  }

  // REACTIVE Result (Minimized): [Name] ([Type]): Your result showed a problem. Come quickly.
  const tests = reactiveTests.length > 0 ? reactiveTests.join(", ") : "በፈተናው";

  // NOTE: This reactive message prioritizes urgency over showing the blood type due to minimal space.
  // I've kept your previous reactive logic but removed the blood type to maintain the minimal size.
  // To include blood type in the reactive message, you would need more characters.
  return `ሰላም ${name},\n እናመሰግናለን።\nየደምዎ አይነት ${typeDisplay}\nውጤትዎ ${tests}ይመርመሩ።\nደ/ብርሃን ደ/ባንክ`;
};

// MODIFIED: The function signature now includes bloodType as the 5th argument
export const sendDonorNotification = async (
  donor,
  donationId,
  hasReactiveResult,
  screeningTests = {},
  bloodType // <--- New 5th parameter for the blood type
) => {
  const rawPhone = donor.phone;
  const phone = normalizePhone(rawPhone);

  const reactiveTests = Object.entries(screeningTests)
    .filter(([_, result]) => ["Positive", "Inconclusive"].includes(result))
    .map(([test]) => {
      const map = {
        hiv: "HIV",
        hepatitisB: "ሄፐታይቲስ B",
        hepatitisC: "ሄፐታይቲስ C",
        syphilis: "ሲፍሊስ",
      };
      return map[test] || test;
    });

  if (!phone) {
    return [{ status: "failed", error: "Invalid phone number" }];
  }

  // Call template generator: PASSING bloodType as the 4th argument
  const message = generateSMSTemplate(
    donor.name,
    donationId,
    hasReactiveResult,
    bloodType, // <--- Passed from the 5th argument of the export function
    reactiveTests
  );

  console.log("Sending SMS to:", phone);
  console.log("Message:", message);

  try {
    const twilioRes = await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phone,
    });

    return [{ status: "sent", sid: twilioRes.sid, to: phone }];
  } catch (err) {
    console.error("Twilio Error:", err.message);
    return [{ status: "failed", error: err.message, to: phone }];
  }
};
