"use client"
import React from 'react'
import {ActivityCalendar} from "react-activity-calendar"
import {useTheme} from 'next-themes'
import { useQuery } from '@tanstack/react-query'
import { getContributionStats } from '../actions'
import { Loader2 } from 'lucide-react'
const ContributionGraph = () => {
    const {theme} = useTheme();
    const {data, isLoading} = useQuery({
        queryKey:['contribution-stats'],
        queryFn: async() => await getContributionStats(),
        staleTime: 1000*60*5
    })
    if(isLoading){
        return (
            <div>
                <div className='flex items-center justify-center'>
                    <Loader2 className='animate-spin h-8 w-8 text-primary'/>
                </div>
            </div>
        )
    }
    if(!data || !data.contributions.length){
        return (
            <div>
                <div className='flex items-center justify-center'>
                    <p>No contributions found</p>
                </div>
            </div>
        )
    }
  return (
    <div className='w-full flex flex-col gap-4 p-4'>
        <div className='text-sm text-muted-foreground'>
            <span className='font-semibold text-foreground'>{data.totalContributions}</span> contributions in the last year
        </div>
        <div className='w-full overflow-x-auto'>
            <div className='flex justify-center min-w-max px-4'>
                <ActivityCalendar
                    data={data.contributions}
                    colorScheme={theme==="dark"?"dark": "light"}
                    blockSize={20}
                    blockMargin={5}
                    fontSize={16}
                    showWeekdayLabels
                    showMonthLabels
                    theme={{
                        light: ['hsl(0, 0%, 92%)', 'hsl(142, 71%, 45%)'],
                        dark: ['#161b22', 'hsl(142, 71%, 45%)'],
                    }}
                />
            </div>
        </div>
    </div>
  )
}

export default ContributionGraph;