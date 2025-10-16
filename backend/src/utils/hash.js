import bcrypt from "bcrypt";
export const hash = (raw) => bcrypt.hash(raw, 10);
export const compare = (raw, hashed) => bcrypt.compare(raw, hashed);
