"use server"
import { fetchUserContribution, getGithubToken } from "@/module/github/lib/github"
import {auth} from '@/lib/auth';
import {headers} from 'next/headers';
import { Octokit } from "octokit";
import prisma from "@/lib/db";

export async function getContributionStats(){
    try {
        const session = await auth.api.getSession({
            headers: await headers(),
        });
        if(!session?.user){
            throw new Error("Unauthorized");
        }
        const token = await getGithubToken();
        const octokit = new Octokit({auth: token});

        const {data: user} = await octokit.rest.users.getAuthenticated();
        const username = user.login;
        const calender = await fetchUserContribution(token, username);
        if(!calender){
            return null;
        }
        const contribution = calender.weeks.flatMap((week: any)=>week.contributionDays.map((day: any)=>({
            date: day.date,
            count: day.contributionCount,
            level: Math.min(4, Math.floor(day.contributionCount/3)),
        })))
        return {
            contributions: contribution,
            totalContributions: calender.totalContributions
        }
    } catch (error) {
        console.error("Error fetching contribution stats:", error);
        throw error;
    }
}

export async function getUserContributionData(){
    try {
        const session = await auth.api.getSession({
            headers: await headers(),
        })
        if(!session){
            throw new Error("Unauthorized");
        }
        const token = await getGithubToken();
        const octokit = new Octokit({auth:token});

        const {data:user} = await octokit.rest.users.getAuthenticated();

        // TODO : Fetch connected repo
        const totalRepos = 30;

        const calender = await fetchUserContribution(token, user.login);
        const totalCommits = calender?.totalContributions || 0;

        const {data:prs} = await octokit.rest.search.issuesAndPullRequests({
            q:`author:${user.login} type:pr`,
            per_page :1
        })
        const totalPrs = prs.total_count

        const totalReviews = 44

        return {
            totalCommits,
            totalPrs,
            totalReviews,
            totalRepos
        }
    } catch (error) {
        console.error("Error fetching user contribution data:", error);
        throw error;
    }
}


export async function getMonthlyActivity(){
    try {
        const session = await auth.api.getSession({
            headers: await headers(),
        })
        if(!session){
            throw new Error("Unauthorized");
        }
        const token = await getGithubToken();
        const octokit = new Octokit({auth:token});

        const {data:user} = await octokit.rest.users.getAuthenticated();

        const calender = await fetchUserContribution(token, user.login);
        if(!calender){
            return [];
        }

        const monthlyData:{
            [key:string]:{commits:number; prs:number; reviews:number; }
        } = {}
        const monthNames = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
        ]

        const now = new Date();
        for(let i = 5; i >= 0; i--){
            const date = new Date(now.getFullYear(), now.getMonth()-i, 1);
            const monthKey = monthNames[date.getMonth()]
            monthlyData[monthKey] = {commits:0, prs:0, reviews:0 }
        }

        calender.weeks.forEach((week:any) => {
            week.contributionDays.forEach((day:any) => {
                const date = new Date(day.date);
                const month = monthNames[date.getMonth()];
                if(monthlyData[month]){
                    monthlyData[month].commits += day.contributionCount;
                }
            })
        })

        const sixMonthAgo = new Date();
        sixMonthAgo.setMonth(sixMonthAgo.getMonth() - 6);
const generateSampleReviews = () => {
            const sampleReviews = [];
            const now = new Date();
            for(let i = 0; i < 45; i++){
                const randomDaysAgo = Math.floor(Math.random() * 180);
                const reviewDate = new Date(now);
                reviewDate.setDate(reviewDate.getDate() - randomDaysAgo);
                sampleReviews.push({
                    createdAt: reviewDate,
                })

            }
            return sampleReviews
        };
const reviews = generateSampleReviews()
reviews.forEach(review => {
    const month = monthNames[review.createdAt.getMonth()];
    if(monthlyData[month]){
        monthlyData[month].reviews += 1;
    }
})

    const {data:prs} = await octokit.rest.search.issuesAndPullRequests({
        q:`author:${user.login} type:pr created:>${
            sixMonthAgo.toISOString().split("T")[0]
        }`,
        per_page: 100,
    })

    prs.items.forEach((pr: any) => {
        const date = new Date(pr.created_at);
        const monthKey = monthNames[date.getMonth()];
        if(monthlyData[monthKey]){
            monthlyData[monthKey].prs += 1;
        }
    });

    return Object.keys(monthlyData).map((month) => ({
        month,
        ...monthlyData[month],
    }));
       
    } catch (error) {
        console.error("Error fetching user contribution data:", error);
        throw error;
    } 
}

 