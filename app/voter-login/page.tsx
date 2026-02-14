"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export default function VoterLogin() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [otp, setOtp] = useState("")
  const [serverOtp, setServerOtp] = useState("")
  const [walletConnected, setWalletConnected] = useState(false)
  const [loading, setLoading] = useState(false)
  const [verified, setVerified] = useState(false)

  // 🔹 Connect Wallet (Mock)
  const handleConnectWallet = () => {
    setWalletConnected(true)
    alert("Wallet Connected Successfully")
  }

  // 🔹 Send OTP to Email
  const sendOtp = async () => {
    if (!walletConnected) {
      alert("Please connect wallet first")
      return
    }

    if (!email) {
      alert("Please enter your email")
      return
    }

    try {
      setLoading(true)

      const response = await fetch("/api/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong")
      }

      setServerOtp(data.otp.toString())
      alert("OTP Sent Successfully")
    } catch (error) {
      console.error(error)
      alert("Failed to send OTP")
    } finally {
      setLoading(false)
    }
  }

  // 🔹 Verify OTP
  const verifyOtp = () => {
    if (!otp) {
      alert("Please enter OTP")
      return
    }

    if (otp === serverOtp) {
      setVerified(true)
      alert("Identity Verified Successfully")
      router.push("/voting-dashboard")
    } else {
      alert("Invalid OTP")
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-900 text-white">
      <Card className="p-8 w-[400px] bg-slate-800 space-y-4 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center">Voter Login</h2>

        {/* Connect Wallet */}
        <Button onClick={handleConnectWallet}>
          {walletConnected ? "Wallet Connected ✅" : "Connect Wallet"}
        </Button>

        {/* Email Input */}
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button onClick={sendOtp} disabled={loading}>
          {loading ? "Sending..." : "Send OTP"}
        </Button>

        {/* OTP Input */}
        <Input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <Button onClick={verifyOtp}>
          Verify Identity
        </Button>

        {verified && (
          <p className="text-green-400 text-center font-semibold">
            Verified Successfully ✅
          </p>
        )}
      </Card>
    </div>
  )
}
