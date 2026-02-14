'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, Shield, Eye, Edit2, Lock, CheckCircle } from 'lucide-react'

interface AdminUser {
  id: number
  name: string
  email: string
  role: 'Super Admin' | 'Election Manager' | 'Auditor' | 'Monitor'
  permissions: string[]
  lastLogin: string
  status: 'active' | 'inactive'
}

const roles: Record<string, { permissions: string[], color: string }> = {
  'Super Admin': {
    permissions: ['Full System Access', 'Deploy Contracts', 'Manage Admins', 'Emergency Pause', 'Audit Logs'],
    color: 'bg-red-500/20 text-red-300'
  },
  'Election Manager': {
    permissions: ['Manage Candidates', 'Start/End Election', 'View Results', 'Deploy Contracts'],
    color: 'bg-blue-500/20 text-blue-300'
  },
  'Auditor': {
    permissions: ['View Audit Logs', 'View Results', 'Verify Transactions', 'Generate Reports'],
    color: 'bg-purple-500/20 text-purple-300'
  },
  'Monitor': {
    permissions: ['View Real-time Data', 'View Logs (Read-only)', 'Generate Reports'],
    color: 'bg-cyan-500/20 text-cyan-300'
  }
}

export function RBACManagement() {
  const [admins, setAdmins] = useState<AdminUser[]>([
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@election.gov',
      role: 'Super Admin',
      permissions: ['Full System Access', 'Deploy Contracts', 'Manage Admins', 'Emergency Pause'],
      lastLogin: '2024-02-14 23:45:12',
      status: 'active'
    },
    {
      id: 2,
      name: 'John Smith',
      email: 'john.smith@election.gov',
      role: 'Election Manager',
      permissions: ['Manage Candidates', 'Start/End Election', 'View Results'],
      lastLogin: '2024-02-14 22:30:45',
      status: 'active'
    },
    {
      id: 3,
      name: 'Emily Davis',
      email: 'emily.davis@election.gov',
      role: 'Auditor',
      permissions: ['View Audit Logs', 'View Results', 'Generate Reports'],
      lastLogin: '2024-02-14 21:15:33',
      status: 'active'
    },
    {
      id: 4,
      name: 'Michael Chen',
      email: 'michael.chen@election.gov',
      role: 'Monitor',
      permissions: ['View Real-time Data', 'View Logs (Read-only)'],
      lastLogin: '2024-02-13 18:45:22',
      status: 'inactive'
    }
  ])

  return (
    <Card className="bg-card border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Role-Based Access Control
        </h3>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm">
          <Users className="w-4 h-4 mr-2" />
          Invite Admin
        </Button>
      </div>

      <div className="space-y-3">
        {admins.map((admin) => (
          <div key={admin.id} className="border border-border bg-secondary/30 rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-semibold text-foreground">{admin.name}</p>
                  <span className={`text-xs px-2 py-1 rounded font-semibold ${roles[admin.role].color}`}>
                    {admin.role}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded font-semibold ${
                    admin.status === 'active'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {admin.status === 'active' ? '● Active' : '● Inactive'}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{admin.email}</p>
                <div className="flex flex-wrap gap-2">
                  {admin.permissions.map((perm, idx) => (
                    <span key={idx} className="text-xs px-2 py-1 bg-secondary rounded flex items-center gap-1 text-muted-foreground">
                      <CheckCircle className="w-3 h-3 text-green-400" />
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 ml-4">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Edit2 className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Lock className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground/70">Last login: {admin.lastLogin}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        {Object.entries(roles).map(([roleName, config]) => (
          <div key={roleName} className="border border-border rounded-lg p-3 bg-secondary/20">
            <p className={`text-xs font-bold mb-2 ${config.color}`}>{roleName}</p>
            <p className="text-xs text-muted-foreground/70">{config.permissions.length} permissions</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
