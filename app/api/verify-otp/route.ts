import { NextResponse } from "next/server"

const otpStore: { [key: string]: number } = {}

export async function POST(req: Request) {
  const { email, otp } = await req.json()

  if (otpStore[email] == Number(otp)) {
    return NextResponse.json({ success: true })
  }

  return NextResponse.json({ success: false })
}
