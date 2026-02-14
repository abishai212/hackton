'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { AlertTriangle, Play, Square } from 'lucide-react'

export function EmergencyPause() {
  const [isPaused, setIsPaused] = useState(false)
  const [showDialog, setShowDialog] = useState(false)
  const [loading, setLoading] = useState(false)
  const [pauseReason, setPauseReason] = useState('')

  const handleTogglePause = () => {
    if (!isPaused) {
      setShowDialog(true)
    } else {
      setLoading(true)
      setTimeout(() => {
        setIsPaused(false)
        setPauseReason('')
        setLoading(false)
      }, 1500)
    }
  }

  const handleConfirmPause = () => {
    setLoading(true)
    setTimeout(() => {
      setIsPaused(true)
      setShowDialog(false)
      setLoading(false)
    }, 1500)
  }

  return (
    <>
      <Card className={`border p-6 ${isPaused ? 'bg-red-950/30 border-red-900/40' : 'bg-card border-border'}`}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              Smart Contract Emergency Pause
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Immediately halt all voting operations and freeze the smart contract
            </p>
          </div>
        </div>

        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-6">
          <p className="text-sm font-semibold text-red-300 mb-2">Current Status</p>
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${isPaused ? 'bg-red-500' : 'bg-green-500 animate-pulse'}`}></div>
            <p className={`font-bold text-lg ${isPaused ? 'text-red-400' : 'text-green-400'}`}>
              {isPaused ? 'PAUSED - All voting disabled' : 'ACTIVE - Voting enabled'}
            </p>
          </div>
          {isPaused && (
            <p className="text-xs text-red-300/70 mt-3 font-mono">
              Paused at: 2024-02-14 23:45:12 UTC<br />
              Duration: 3 minutes 24 seconds
            </p>
          )}
        </div>

        <div className="space-y-3 mb-6">
          <div>
            <label className="text-sm font-semibold text-foreground block mb-2">
              Reason for Pause (if applicable)
            </label>
            <textarea
              value={pauseReason}
              onChange={(e) => setPauseReason(e.target.value)}
              placeholder="e.g., Suspicious activity detected, Emergency maintenance required..."
              className="w-full bg-background border border-border rounded-lg p-3 text-foreground placeholder:text-muted-foreground text-sm min-h-20 resize-none"
              disabled={isPaused}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <Button
            onClick={handleTogglePause}
            disabled={loading}
            className={`py-6 font-bold text-base ${
              isPaused
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
          >
            {isPaused ? (
              <>
                <Play className="w-5 h-5 mr-2" />
                Resume Voting
              </>
            ) : (
              <>
                <Square className="w-5 h-5 mr-2" />
                Emergency Pause Now
              </>
            )}
          </Button>
          <div className="bg-secondary/40 rounded-lg p-3 border border-border flex items-center justify-between text-sm">
            <div>
              <p className="text-muted-foreground text-xs mb-1">Last Used</p>
              <p className="font-semibold text-foreground">Never</p>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground text-xs mb-1">Paused Count</p>
              <p className="font-semibold text-foreground">0</p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-yellow-300 mb-1">Critical Action</p>
            <p className="text-yellow-200/70">Pausing the contract will immediately disable all voting, prevent vote submission, and freeze results. This action can be reversed but requires authorization confirmation.</p>
          </div>
        </div>
      </Card>

      {/* Confirmation Dialog */}
      <AlertDialog open={showDialog} onOpenChange={setShowDialog}>
        <AlertDialogContent className="bg-card border-border max-w-lg">
          <AlertDialogTitle className="text-red-400 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Confirm Emergency Pause
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground">
            You are about to pause the voting smart contract. This action will:
          </AlertDialogDescription>
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <span className="text-red-400 font-bold mt-1">•</span>
              <span className="text-red-200">Immediately disable all voting operations</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-400 font-bold mt-1">•</span>
              <span className="text-red-200">Prevent new vote submissions</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-400 font-bold mt-1">•</span>
              <span className="text-red-200">Freeze current vote counts and results</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-400 font-bold mt-1">•</span>
              <span className="text-red-200">Log this action for audit trail</span>
            </div>
          </div>
          <p className="text-sm text-yellow-300 font-semibold">This action cannot be undone without explicit admin authorization.</p>
          <div className="flex gap-3 pt-4">
            <AlertDialogCancel className="border-border text-foreground hover:bg-secondary">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmPause}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white font-bold"
            >
              {loading ? 'Pausing...' : 'Confirm Pause'}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
