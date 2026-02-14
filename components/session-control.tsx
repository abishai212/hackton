'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Clock, LogOut, AlertCircle } from 'lucide-react'

interface SessionOption {
  minutes: number
  label: string
  description: string
}

export function SessionControl() {
  const [timeoutMinutes, setTimeoutMinutes] = useState(60)
  const [currentSession, setCurrentSession] = useState({
    startTime: '2024-02-14 22:15:00',
    duration: '1 hour 30 minutes',
    device: 'Chrome / Windows 10',
    ipAddress: '192.168.1.45'
  })

  const timeoutOptions: SessionOption[] = [
    { minutes: 15, label: '15 min', description: 'High Security' },
    { minutes: 30, label: '30 min', description: 'Recommended' },
    { minutes: 60, label: '1 hour', description: 'Default' },
    { minutes: 120, label: '2 hours', description: 'Extended' },
    { minutes: 240, label: '4 hours', description: 'Long Session' }
  ]

  return (
    <Card className="bg-card border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          Session & Timeout Control
        </h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Current Session */}
        <div className="bg-secondary/30 border border-border rounded-lg p-4">
          <p className="text-sm font-semibold text-foreground mb-4">Current Session</p>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-muted-foreground text-xs mb-1">Session Start</p>
              <p className="font-mono text-foreground">{currentSession.startTime}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs mb-1">Active Duration</p>
              <p className="font-semibold text-foreground">{currentSession.duration}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs mb-1">Device & Browser</p>
              <p className="font-mono text-foreground text-xs">{currentSession.device}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs mb-1">IP Address</p>
              <p className="font-mono text-foreground text-xs">{currentSession.ipAddress}</p>
            </div>
          </div>
          <Button className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white text-sm">
            <LogOut className="w-4 h-4 mr-2" />
            End Session & Logout
          </Button>
        </div>

        {/* Session Timeout Settings */}
        <div className="bg-secondary/30 border border-border rounded-lg p-4">
          <p className="text-sm font-semibold text-foreground mb-4">Inactivity Timeout</p>
          <div className="space-y-2 mb-4">
            {timeoutOptions.map((option) => (
              <label key={option.minutes} className="flex items-center p-2 rounded-lg hover:bg-secondary/50 cursor-pointer border border-transparent hover:border-border transition-colors">
                <input
                  type="radio"
                  name="timeout"
                  value={option.minutes}
                  checked={timeoutMinutes === option.minutes}
                  onChange={(e) => setTimeoutMinutes(Number(e.target.value))}
                  className="w-4 h-4"
                />
                <div className="ml-3 flex-1">
                  <p className="text-sm font-semibold text-foreground">{option.label}</p>
                  <p className="text-xs text-muted-foreground">{option.description}</p>
                </div>
              </label>
            ))}
          </div>
          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm">
            Save Timeout Setting
          </Button>
        </div>
      </div>

      {/* Session Security Info */}
      <div className="space-y-3">
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-blue-300 mb-1">Session Auto-Lock</p>
            <p className="text-blue-200/70">Session will automatically lock after {timeoutMinutes} minutes of inactivity. You will need to re-authenticate to resume.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-3 text-xs">
          <div className="bg-secondary/40 rounded-lg p-3 border border-border">
            <p className="text-muted-foreground mb-1">All Active Sessions</p>
            <p className="font-bold text-foreground text-lg">1</p>
          </div>
          <div className="bg-secondary/40 rounded-lg p-3 border border-border">
            <p className="text-muted-foreground mb-1">Max Concurrent Sessions</p>
            <p className="font-bold text-foreground text-lg">3</p>
          </div>
          <div className="bg-secondary/40 rounded-lg p-3 border border-border">
            <p className="text-muted-foreground mb-1">Session Token Expiry</p>
            <p className="font-bold text-foreground text-lg">1:34:22</p>
          </div>
        </div>
      </div>
    </Card>
  )
}
