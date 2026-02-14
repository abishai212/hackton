'use client'

import { Card } from '@/components/ui/card'
import { Activity, Zap, TrendingUp, Server } from 'lucide-react'

interface NetworkNode {
  name: string
  status: 'online' | 'degraded' | 'offline'
  latency: string
  gasPrice: string
}

export function NetworkStatus() {
  const networks: NetworkNode[] = [
    {
      name: 'Ethereum Sepolia',
      status: 'online',
      latency: '125ms',
      gasPrice: '2.5 Gwei'
    },
    {
      name: 'Polygon Network',
      status: 'online',
      latency: '89ms',
      gasPrice: '1.2 Gwei'
    },
    {
      name: 'Arbitrum One',
      status: 'degraded',
      latency: '245ms',
      gasPrice: '0.8 Gwei'
    },
    {
      name: 'Smart Contract Node',
      status: 'online',
      latency: '45ms',
      gasPrice: 'N/A'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-500/20 border-green-500/40 text-green-300'
      case 'degraded':
        return 'bg-yellow-500/20 border-yellow-500/40 text-yellow-300'
      case 'offline':
        return 'bg-red-500/20 border-red-500/40 text-red-300'
      default:
        return 'bg-muted'
    }
  }

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-500 animate-pulse'
      case 'degraded':
        return 'bg-yellow-500 animate-pulse'
      case 'offline':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const onlineCount = networks.filter(n => n.status === 'online').length

  return (
    <Card className="bg-card border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Server className="w-5 h-5 text-primary" />
          Blockchain Network Status
        </h3>
        <div className="flex items-center gap-2 text-sm">
          <Activity className="w-4 h-4 text-green-400" />
          <span className="text-green-400 font-semibold">{onlineCount}/{networks.length} Online</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {networks.map((network, idx) => (
          <div
            key={idx}
            className={`border rounded-lg p-4 flex items-start gap-3 ${getStatusColor(network.status)}`}
          >
            <div className={`w-3 h-3 rounded-full flex-shrink-0 mt-1 ${getStatusDot(network.status)}`}></div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm mb-2">{network.name}</p>
              <div className="flex gap-4 text-xs opacity-90">
                <div className="flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  <span>Latency: {network.latency}</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>Gas: {network.gasPrice}</span>
                </div>
              </div>
            </div>
            <span className="text-xs font-bold whitespace-nowrap capitalize opacity-75">
              {network.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-muted-foreground text-xs mb-1">Avg Block Time</p>
            <p className="font-bold text-foreground">12.4s</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs mb-1">Network TPS</p>
            <p className="font-bold text-foreground">2,847</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs mb-1">Uptime (24h)</p>
            <p className="font-bold text-green-400">99.98%</p>
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 bg-primary/10 border border-primary/30 rounded-lg">
        <p className="text-xs text-primary font-semibold mb-1">RPC Endpoint Status</p>
        <p className="text-xs text-muted-foreground/70 font-mono">wss://voting-rpc.election-chain.gov</p>
      </div>
    </Card>
  )
}
