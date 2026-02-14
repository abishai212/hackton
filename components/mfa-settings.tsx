'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Shield, Smartphone, Key, AlertCircle } from 'lucide-react'

interface MFAMethod {
  id: string
  name: string
  icon: React.ReactNode
  enabled: boolean
  verified: boolean
  lastUsed?: string
  description: string
}

export function MFASettings() {
  const [mfaMethods, setMFAMethods] = useState<MFAMethod[]>([
    {
      id: 'totp',
      name: 'TOTP Authenticator',
      icon: <Smartphone className="w-5 h-5" />,
      enabled: true,
      verified: true,
      lastUsed: '2024-02-14 23:45',
      description: 'Time-based One-Time Password via Google Authenticator, Authy, etc.'
    },
    {
      id: 'hardware',
      name: 'Hardware Security Key',
      icon: <Key className="w-5 h-5" />,
      enabled: false,
      verified: false,
      description: 'YubiKey, Titan Security Key, or FIDO2 compatible devices'
    },
    {
      id: 'sms',
      name: 'SMS Authentication',
      icon: <AlertCircle className="w-5 h-5" />,
      enabled: false,
      verified: false,
      description: 'One-time codes sent to registered phone number (less secure)'
    }
  ])

  const toggleMFA = (id: string) => {
    setMFAMethods(methods =>
      methods.map(method =>
        method.id === id
          ? { ...method, enabled: !method.enabled }
          : method
      )
    )
  }

  const enabledCount = mfaMethods.filter(m => m.enabled).length

  return (
    <Card className="bg-card border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Multi-Factor Authentication
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {enabledCount} method{enabledCount !== 1 ? 's' : ''} active
          </p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
          enabledCount >= 2
            ? 'bg-green-500/20 text-green-400'
            : 'bg-yellow-500/20 text-yellow-400'
        }`}>
          {enabledCount >= 2 ? 'Secure' : 'Warning'}
        </div>
      </div>

      <div className="space-y-4">
        {mfaMethods.map((method) => (
          <div key={method.id} className="border border-border bg-secondary/30 rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg text-primary">
                  {method.icon}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{method.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{method.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {method.verified && (
                  <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded font-semibold">
                    Verified
                  </span>
                )}
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={method.enabled}
                    onChange={() => toggleMFA(method.id)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-primary peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
            </div>
            {method.lastUsed && (
              <p className="text-xs text-muted-foreground/70">Last used: {method.lastUsed}</p>
            )}
          </div>
        ))}
      </div>

      {enabledCount < 2 && (
        <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-yellow-300">Recommendation: Enable multiple MFA methods</p>
            <p className="text-yellow-200/70 mt-1">Having at least 2 authentication methods provides better protection against compromise.</p>
          </div>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-border flex gap-2">
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm">
          Configure TOTP
        </Button>
        <Button variant="outline" className="border-border text-muted-foreground hover:bg-secondary text-sm">
          Register Hardware Key
        </Button>
      </div>
    </Card>
  )
}
