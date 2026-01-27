import { SignJWT, jwtVerify } from "jose";

// Ensure SESSION_SECRET is defined
if (!process.env.SESSION_SECRET) {
  throw new Error('Invalid/Missing environment variable: "SESSION_SECRET"');
}

const secret = new TextEncoder().encode(process.env.SESSION_SECRET);

// Function to create a secure token
export async function encrypt(payload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("2h")
    .sign(secret);
}

export async function createRestToken(email) {
  return await new SignJWT ({email})
  .setProtectedHeader({alg:'HS256'})
  .setIssuedAt()
  .setExpirationTime("15m")
  .sign(secret)
}
// Function to verify and decode the token
export async function decrypt(token) {
  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    return null;
  }
}