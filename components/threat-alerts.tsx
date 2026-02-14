'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AlertTriangle, AlertCircle, Shield, XCircle } from 'lucide-react'

interface ThreatAlert {
  id: number
  level: 'critical' | 'high' | 'medium'
  title: string
  description: string
  timestamp: string
  source: string
  action?: string
}

export function ThreatAlerts() {
  const alerts: ThreatAlert[] = [
    {
      id: 1,
      level: 'critical',
      title: 'Multiple Failed Login Attempts',
      description: 'Detected 15 failed authentication attempts from IP 203.45.12.89 in the last 5 minutes.',
      timestamp: '2024-02-14 23:38:05',
      source: '203.45.12.89',
      action: 'Block IP'
    },
    {
      id: 2,
      level: 'high',
      title: 'Unusual Admin Activity',
      description: 'Admin account accessed from new IP address 185.220.101.45 outside normal business hours.',
      timestamp: '2024-02-14 23:12:47',
      source: 'System Monitor',
      action: 'Investigate'
    },
    {
      id: 3,
      level: 'medium',
      title: 'Scheduled Maintenance Alert',
      description: 'Database backup and security audit scheduled for 2024-02-15 02:00 UTC.',
      timestamp: '2024-02-14 22:45:00',
      source: 'Scheduled Task'
    }
  ]

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="w-5 h-5" />
      case 'medium':
        return <AlertCircle className="w-5 h-5" />
      default:
        return <Shield className="w-5 h-5" />
    }
  }

  const getLevelStyle = (level: string) => {
    switch (level) {
      case 'critical':
        return 'bg-red-600/20 border-red-600/40 text-red-300'
      case 'high':
        return 'bg-red-500/20 border-red-500/40 text-red-300'
      case 'medium':
        return 'bg-yellow-500/20 border-yellow-500/40 text-yellow-300'
      default:
        return 'bg-blue-500/20 border-blue-500/40 text-blue-300'
    }
  }

  const activeAlerts = alerts.filter(a => a.level !== 'medium')

  return (
    <Card className={`border p-6 ${activeAlerts.length > 0 ? 'bg-red-950/20 border-red-900/40' : 'bg-card border-border'}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Suspicious Activity Monitor
        </h3>
        {activeAlerts.length > 0 && (
          <span className="px-3 py-1 bg-red-500 text-white rounded-full text-xs font-bold animate-pulse flex items-center gap-2">
            <XCircle className="w-3 h-3" />
            {activeAlerts.length} Active Alert{activeAlerts.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`border rounded-lg p-4 flex items-start justify-between ${getLevelStyle(alert.level)}`}
          >
            <div className="flex items-start gap-3 flex-1">
              <div className="mt-1">
                {getLevelIcon(alert.level)}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm mb-1">{alert.title}</p>
                <p className="text-xs opacity-90">{alert.description}</p>
                <div className="flex items-center gap-4 mt-2 text-xs opacity-75">
                  <span>From: {alert.source}</span>
                  <span>{alert.timestamp}</span>
                </div>
              </div>
            </div>
            {alert.action && (
              <Button
                size="sm"
                className="ml-4 text-xs font-semibold"
                variant={alert.level === 'critical' || alert.level === 'high' ? 'default' : 'outline'}
              >
                {alert.action}
              </Button>
            )}
          </div>
        ))}
      </div>

      {alerts.length === 0 && (
        <div className="text-center py-8">
          <Shield className="w-12 h-12 text-primary/30 mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">No suspicious activity detected</p>
          <p className="text-muted-foreground/60 text-xs mt-1">System is running normally</p>
        </div>
      )}
    </Card>
  )
}
