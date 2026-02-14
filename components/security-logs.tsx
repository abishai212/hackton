'use client'

import { Card } from '@/components/ui/card'
import { AlertCircle, CheckCircle, Lock, LogOut, Users, Zap } from 'lucide-react'

interface SecurityLog {
  id: number
  timestamp: string
  action: string
  admin: string
  status: 'success' | 'failed' | 'warning'
  details: string
  ipAddress: string
}

const logs: SecurityLog[] = [
  {
    id: 1,
    timestamp: '2024-02-14 23:45:12',
    action: 'Smart Contract Emergency Pause',
    admin: 'Admin Sarah',
    status: 'success',
    details: 'Emergency pause activated due to suspicious activity detected',
    ipAddress: '192.168.1.45'
  },
  {
    id: 2,
    timestamp: '2024-02-14 23:38:05',
    action: 'Failed Login Attempt',
    admin: 'Unknown',
    status: 'failed',
    details: 'Multiple failed authentication attempts from IP 203.45.12.89',
    ipAddress: '203.45.12.89'
  },
  {
    id: 3,
    timestamp: '2024-02-14 23:30:22',
    action: 'Role Assignment',
    admin: 'Admin John',
    status: 'success',
    details: 'Assigned Auditor role to user elections-monitor@gov.us',
    ipAddress: '192.168.1.78'
  },
  {
    id: 4,
    timestamp: '2024-02-14 23:15:47',
    action: 'IP Whitelist Modified',
    admin: 'Admin Sarah',
    status: 'success',
    details: 'Added IP range 10.0.0.0/8 to whitelist',
    ipAddress: '192.168.1.45'
  },
  {
    id: 5,
    timestamp: '2024-02-14 23:02:33',
    action: 'MFA Enabled',
    admin: 'Admin John',
    status: 'success',
    details: 'TOTP-based MFA enabled for user account',
    ipAddress: '192.168.1.78'
  },
  {
    id: 6,
    timestamp: '2024-02-14 22:48:19',
    action: 'Session Timeout Modified',
    admin: 'Admin Sarah',
    status: 'warning',
    details: 'Session timeout extended to 120 minutes (standard is 60)',
    ipAddress: '192.168.1.45'
  }
]

export function SecurityLogs() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-400'
      case 'failed':
        return 'text-red-500'
      case 'warning':
        return 'text-yellow-500'
      default:
        return 'text-muted-foreground'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4" />
      case 'failed':
        return <AlertCircle className="w-4 h-4" />
      case 'warning':
        return <AlertCircle className="w-4 h-4" />
      default:
        return <Lock className="w-4 h-4" />
    }
  }

  const getActionIcon = (action: string) => {
    if (action.includes('Login')) return <LogOut className="w-4 h-4" />
    if (action.includes('Pause')) return <Zap className="w-4 h-4" />
    if (action.includes('Role')) return <Users className="w-4 h-4" />
    return <Lock className="w-4 h-4" />
  }

  return (
    <Card className="bg-card border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground">Real-Time Security Logs</h3>
        <span className="text-xs px-3 py-1 bg-green-500/20 text-green-400 rounded-full font-semibold">
          Live
        </span>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {logs.map((log) => (
          <div key={log.id} className="border border-border bg-secondary/30 rounded-lg p-4 hover:bg-secondary/50 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-secondary ${getStatusColor(log.status)}`}>
                  {getActionIcon(log.action)}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{log.action}</p>
                  <p className="text-xs text-muted-foreground">{log.admin} • {log.ipAddress}</p>
                </div>
              </div>
              <div className={`flex items-center gap-1 ${getStatusColor(log.status)}`}>
                {getStatusIcon(log.status)}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mb-2">{log.details}</p>
            <p className="text-xs text-muted-foreground/60 font-mono">{log.timestamp}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <button className="text-primary text-sm font-semibold hover:text-primary/80">
          View Full Audit Trail →
        </button>
      </div>
    </Card>
  )
}
