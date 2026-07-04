import { createClient } from "@supabase/supabase-js";
import type { NextFunction, Request, Response } from "express";

const supabase = createClient(
  "https://qlryqdawrguvmqpwjqwn.supabase.co",
  process.env.SUPABASE_SECRET_KEY!
);

console.log("SECRET KEY EXISTS:", !!process.env.SUPABASE_SECRET_KEY);

export async function middleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const token = req.headers.authorization;

    console.log("Token:", token);

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(token);

    console.log("User:", user);
    console.log("Error:", error);

    if (!user) {
      return res.status(403).json({
        message: "Incorrect credentials",
      });
    }

    const address = user.user_metadata?.custom_claims?.address;

    console.log("Address:", address);

    if (!address) {
      return res.status(403).json({
        message: "Address missing",
      });
    }

    req.userId = address;
    next();
  } catch (e) {
    console.error(e);

    return res.status(500).json({
      message: "Internal error",
    });
  }
}