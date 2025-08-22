"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Clock,
  ExternalLink,
  Twitter,
  MessageCircle,
  Gift,
  CheckCircle,
  AlertCircle,
  Calendar,
  Coins,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface Airdrop {
  id: string
  name: string
  symbol: string
  description: string
  logo: string
  status: "upcoming" | "active" | "ended" | "claimed"
  category: string
  blockchain: string
  totalReward: string
  participants: number
  maxParticipants?: number
  startDate: string
  endDate: string
  requirements: string[]
  claimAmount?: string
  website: string
  twitter: string
  discord?: string
  difficulty: "Easy" | "Medium" | "Hard"
  estimatedValue: string
}

interface AirdropCardProps {
  airdrop: Airdrop
  walletConnected: boolean
}

export function AirdropCard({ airdrop, walletConnected }: AirdropCardProps) {
  const [isClaiming, setIsClaiming] = useState(false)
  const [isParticipating, setIsParticipating] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-500"
      case "active":
        return "bg-green-500"
      case "ended":
        return "bg-gray-500"
      case "claimed":
        return "bg-purple-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Clock className="h-4 w-4" />
      case "active":
        return <Gift className="h-4 w-4" />
      case "ended":
        return <AlertCircle className="h-4 w-4" />
      case "claimed":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Hard":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const getProgressPercentage = () => {
    if (!airdrop.maxParticipants) return 0
    return (airdrop.participants / airdrop.maxParticipants) * 100
  }

  const handleParticipate = async () => {
    if (typeof window !== "undefined" && (window as any).interact_button) {
      ;(window as any).interact_button()
    }

    setIsParticipating(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      toast({
        title: "Successfully Joined!",
        description: `You're now participating in the ${airdrop.name} airdrop`,
      })
    } catch (error) {
      toast({
        title: "Participation Failed",
        description: "Failed to join airdrop. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsParticipating(false)
    }
  }

  const handleClaim = async () => {
    if (typeof window !== "undefined" && (window as any).interact_button) {
      ;(window as any).interact_button()
    }

    setIsClaiming(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 3000))
      toast({
        title: "Tokens Claimed!",
        description: `Successfully claimed ${airdrop.claimAmount} to your wallet`,
      })
    } catch (error) {
      toast({
        title: "Claim Failed",
        description: "Failed to claim tokens. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsClaiming(false)
    }
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <img
              src={airdrop.logo || "/placeholder.svg"}
              alt={airdrop.name}
              className="h-12 w-12 rounded-full"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = `/placeholder.svg?height=48&width=48&query=${airdrop.name} logo`
              }}
            />
            <div>
              <CardTitle className="text-lg">{airdrop.name}</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">
                  {airdrop.symbol}
                </Badge>
                <Badge className={`text-xs ${getStatusColor(airdrop.status)}`}>
                  {getStatusIcon(airdrop.status)}
                  <span className="ml-1 capitalize">{airdrop.status}</span>
                </Badge>
              </div>
            </div>
          </div>
          <Badge className={getDifficultyColor(airdrop.difficulty)}>{airdrop.difficulty}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{airdrop.description}</p>

        {/* Key Stats */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground">Total Reward</div>
            <div className="font-semibold">{airdrop.totalReward}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Est. Value</div>
            <div className="font-semibold text-green-600">{airdrop.estimatedValue}</div>
          </div>
        </div>

        {/* Participation Progress */}
        {airdrop.maxParticipants && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Participants</span>
              <span>
                {airdrop.participants.toLocaleString()} / {airdrop.maxParticipants.toLocaleString()}
              </span>
            </div>
            <Progress value={getProgressPercentage()} className="h-2" />
          </div>
        )}

        {/* Dates */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>Start: {formatDate(airdrop.startDate)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>End: {formatDate(airdrop.endDate)}</span>
          </div>
        </div>

        {/* Requirements */}
        <div>
          <div className="text-sm font-medium mb-2">Requirements:</div>
          <div className="space-y-1">
            {airdrop.requirements.slice(0, 3).map((req, index) => (
              <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="h-1 w-1 bg-primary rounded-full"></div>
                <span>{req}</span>
              </div>
            ))}
            {airdrop.requirements.length > 3 && (
              <div className="text-xs text-muted-foreground">+{airdrop.requirements.length - 3} more requirements</div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          {airdrop.status === "active" && (
            <>
              {airdrop.claimAmount ? (
                <button
                  onClick={handleClaim}
                  disabled={isClaiming}
                  className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Coins className="h-4 w-4" />
                  {isClaiming ? "Claiming..." : `Claim ${airdrop.claimAmount}`}
                </button>
              ) : (
                <button
                  onClick={handleParticipate}
                  disabled={isParticipating}
                  className="w-full bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Gift className="h-4 w-4" />
                  {isParticipating ? "Joining..." : "Join Airdrop"}
                </button>
              )}
            </>
          )}

          {airdrop.status === "upcoming" && (
            <Button variant="outline" className="w-full bg-transparent" disabled>
              <Clock className="mr-2 h-4 w-4" />
              Starts {formatDate(airdrop.startDate)}
            </Button>
          )}

          {airdrop.status === "ended" && (
            <Button variant="outline" className="w-full bg-transparent" disabled>
              <AlertCircle className="mr-2 h-4 w-4" />
              Airdrop Ended
            </Button>
          )}

          {airdrop.status === "claimed" && (
            <Button variant="outline" className="w-full bg-green-50 border-green-200 text-green-800" disabled>
              <CheckCircle className="mr-2 h-4 w-4" />
              Already Claimed
            </Button>
          )}

          {/* Social Links */}
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
              <a href={airdrop.website} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
            <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
              <a href={airdrop.twitter} target="_blank" rel="noopener noreferrer">
                <Twitter className="h-3 w-3" />
              </a>
            </Button>
            {airdrop.discord && (
              <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                <a href={airdrop.discord} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-3 w-3" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
