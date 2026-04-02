"use client"
import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { GitCommit, GitPullRequest, MessageSquare, GitBranch } from "lucide-react"
import { useQuery } from "@tanstack/react-query"
import ContributionGraph from '@/module/dashboard/components/contributionGraph'
import { getUserContributionData,getMonthlyActivity } from "@/module/dashboard/actions"

const mainPage = () => {
  const {data: stats, isLoading} =  useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async() => await getUserContributionData(),
    refetchOnWindowFocus: false,
  })

  const {data: monthlyActivity, isLoading: isLoadingActivity} = useQuery({
    queryKey: ["monthly-activity"],
    queryFn: async() => await getMonthlyActivity(),
    refetchOnWindowFocus: false,
  })
  return (
    <div className='space-y-6'>
      <div>
          <h1 className='text-3xl font-bold'>Dashboard</h1>
          <p className='text-muted-foreground'>Overview of your contributions</p>
      </div>
      <div className='grid gap-4 md:grid-cols-4'>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className='text-sm font-medium'>Total Repositories</CardTitle>
            <GitBranch className='text-muted foreground h-4 w-4'/>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalRepos || 0}</div>
            <p className="text-xs text-muted-foreground">Connected Repos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className='text-sm font-medium'>Total Commits</CardTitle>
            <GitCommit className='text-muted foreground h-4 w-4'/>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalCommits || 0}</div>
            <p className="text-xs text-muted-foreground">Commits this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className='text-sm font-medium'>Total Pull Requests</CardTitle>
            <GitPullRequest className='text-muted foreground h-4 w-4'/>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalPrs || 0}</div>
            <p className="text-xs text-muted-foreground">PRs this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className='text-sm font-medium'>Total Reviews</CardTitle>
            <MessageSquare className='text-muted foreground h-4 w-4'/>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalReviews || 0}</div>
            <p className="text-xs text-muted-foreground">Reviews this month</p>
          </CardContent>
        </Card>

      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contribution Activity</CardTitle>
          <CardDescription>Track your contributions over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ContributionGraph/>
        </CardContent>
      </Card>
      <div className='grid gap-4 md:grid-cols-2'>
        <Card className='col-span-2'>
          <CardHeader>
            <CardTitle>Activity Overview</CardTitle>
            <CardDescription>Monthly contributions</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyActivity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="commits" fill="#8884d8" />
                <Bar dataKey="prs" fill="#82ca9d" />
                <Bar dataKey="reviews" fill="#ffc658" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}

export default mainPage