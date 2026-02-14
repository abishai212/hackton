'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Globe, Plus, Trash2, CheckCircle } from 'lucide-react'

interface WhitelistEntry {
  id: number
  ipAddress: string
  description: string
  addedDate: string
  active: boolean
  lastAccess: string
}

export function IPWhitelist() {
  const [entries, setEntries] = useState<WhitelistEntry[]>([
    {
      id: 1,
      ipAddress: '192.168.1.45',
      description: 'Admin Sarah - Main Office',
      addedDate: '2024-01-15',
      active: true,
      lastAccess: '2024-02-14 23:45:12'
    },
    {
      id: 2,
      ipAddress: '192.168.1.78',
      description: 'Admin John - Main Office',
      addedDate: '2024-01-15',
      active: true,
      lastAccess: '2024-02-14 22:30:45'
    },
    {
      id: 3,
      ipAddress: '10.0.0.0/8',
      description: 'Internal Network Range',
      addedDate: '2024-01-20',
      active: true,
      lastAccess: '2024-02-14 20:15:33'
    },
    {
      id: 4,
      ipAddress: '203.45.89.123',
      description: 'Backup Admin - Remote',
      addedDate: '2024-02-10',
      active: false,
      lastAccess: '2024-02-12 14:20:00'
    }
  ])

  const [newIP, setNewIP] = useState('')
  const [newDesc, setNewDesc] = useState('')

  const handleAddIP = () => {
    if (newIP.trim()) {
      setEntries([
        ...entries,
        {
          id: Math.max(...entries.map(e => e.id), 0) + 1,
          ipAddress: newIP,
          description: newDesc || 'New Entry',
          addedDate: new Date().toISOString().split('T')[0],
          active: true,
          lastAccess: 'Never'
        }
      ])
      setNewIP('')
      setNewDesc('')
    }
  }

  const handleRemove = (id: number) => {
    setEntries(entries.filter(e => e.id !== id))
  }

  return (
    <Card className="bg-card border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Globe className="w-5 h-5 text-primary" />
          IP Whitelist Configuration
        </h3>
      </div>

      <div className="bg-secondary/40 rounded-lg p-4 mb-6 border border-border">
        <p className="text-sm font-semibold text-foreground mb-3">Add New IP Address</p>
        <div className="flex gap-2 flex-col md:flex-row">
          <Input
            placeholder="192.168.1.1 or 10.0.0.0/8"
            value={newIP}
            onChange={(e) => setNewIP(e.target.value)}
            className="bg-background border-border text-foreground placeholder:text-muted-foreground flex-1"
          />
          <Input
            placeholder="Description (optional)"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            className="bg-background border-border text-foreground placeholder:text-muted-foreground flex-1"
          />
          <Button
            onClick={handleAddIP}
            className="bg-primary hover:bg-primary/90 text-primary-foreground whitespace-nowrap"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        {entries.map((entry) => (
          <div key={entry.id} className="border border-border bg-secondary/30 rounded-lg p-4 flex items-start justify-between hover:bg-secondary/50 transition-colors">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <p className="font-mono font-semibold text-foreground text-sm">{entry.ipAddress}</p>
                {entry.active ? (
                  <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded font-semibold flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Active
                  </span>
                ) : (
                  <span className="text-xs px-2 py-1 bg-gray-500/20 text-gray-400 rounded font-semibold">
                    Inactive
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground mb-2">{entry.description}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground/70">
                <span>Added: {entry.addedDate}</span>
                <span>Last Access: {entry.lastAccess}</span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleRemove(entry.id)}
              className="h-8 w-8 p-0 ml-4"
            >
              <Trash2 className="w-4 h-4 text-red-500/70 hover:text-red-500" />
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg text-xs text-muted-foreground">
        <p className="font-semibold text-blue-300 mb-1">Whitelist Mode Active</p>
        <p>Only IPs in this list can access the admin dashboard. All other connections will be blocked.</p>
      </div>
    </Card>
  )
}
