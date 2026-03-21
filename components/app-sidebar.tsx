"use client"
import { useSession } from "@/lib/auth-client";
import { BookOpen, Github, LogOut, LogOutIcon, Moon, Settings, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import Link from "next/link";
import React, { useEffect, useState } from "react"
import { 
    Sidebar, 
    SidebarContent, 
    SidebarHeader, 
    SidebarGroup, 
    SidebarGroupContent, 
    SidebarMenu, 
    SidebarMenuItem, 
    SidebarMenuButton, 
    SidebarFooter
} from "./ui/sidebar";
import Logout from "@/module/auth/components/logout";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import {Avatar, AvatarFallback, AvatarImage} from "./ui/avatar";

export const AppSidebar = () => {
    const {theme, setTheme} = useTheme();
    const [mounted, setMounted] = useState(false)
    const pathname = usePathname();
    const {data:session} = useSession();
    useEffect(() => {
        setMounted(true);
    }, []);
    const navigationItems = [
        {
            title: "Dashboard",
            url: "/dashboard",
            icon: BookOpen,
        },
        {
            title: "Repository",
            url: "/dashboard/repository",
            icon: Github,
        },
        {
            title: "Reviews",
            url: "/dashboard/reviews",
            icon: BookOpen,
        },
        {
            title: "Subscription",
            url: "/dashboard/subscription",
            icon: BookOpen,
        },
        {
            title: "Settings",
            url: "/dashboard/settings",
            icon: Settings,
        }
    ]

    const isActive = (url: string) => {
        return pathname === url || pathname.startsWith(url + "/") && url !== "/dashboard";
    }
    
    if(!mounted || !session) return null;
    const user = session.user;
    const userName = user.name || "Mehmaan";
    const userEmail = user.email || "";
    const userInitials = userName.split(" ").map((n) => n[0]).join("").toUpperCase();
    const userAvatar = user.image || "";
    return (
        <Sidebar>
            <SidebarHeader className="border-b">
                <div className="flex flex-col gap-4 px-2 py-6">
                    <div className="flex items-center gap-4 px-3 py-4 rounded-lg bg-sidebar-accent/50 hover:bg-sidebar-accent/70 transition-colors">
                        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary text-primary-foreground flex-shrink-0">
                            <Github className="w-6 h-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-sidebar-foreground tracking-wide">
                                Connected Account
                            </p>
                            <p className="text-sm font-medium text-sidebar-foreground/90">
                                @{userName}
                            </p>
                        </div>
                    </div>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navigationItems.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild isActive={isActive(item.url)}>
                                        <Link href={item.url}>
                                            <item.icon className="mr-2 h-4 w-4" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <SidebarMenuButton size="lg" className="h-12 px-4 rounded-lg data-[state-open]:bg-sidebar-accent data-[state=open]
                            :text-sidebar-accent-foreground hover:bg-sidebar-accent/50 transition-colors">
                                <Avatar className="h-10 w-10 rounded-lg shrink-0">
                                    <AvatarImage src={userAvatar} />
                                    <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground">
                                        {userInitials}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col gap-1">
                                    <p className="text-sm font-medium text-sidebar-foreground">
                                        {userName}
                                    </p>
                                    <p className="text-xs text-sidebar-foreground/90">
                                        {userEmail}
                                    </p>
                                </div>
                            </SidebarMenuButton >
                        </DropdownMenuTrigger>

                        <DropdownMenuContent className="w-50 rounded-lg" align="end" side="right" sideOffset={8}>
                            <div className="px-2 py-3 border-t border-b">
                                <DropdownMenuItem asChild>
                                    <button onClick={() => setTheme(theme==="dark" ? "light" : "dark")}
                                        className="w-full px-3 py-3 flex flex-items-center gap-3 cursor-pointer rounded-md hover:bg-sidebar-accent/50 transition-colors text-sm font-medium text-sidebar-foreground"
                                        >
                                            {
                                                theme === "dark" ? (
                                                    <>
                                                    <Sun className="w-4 h-4" />
                                                    <span >Light Mode</span>
                                                    </>
                                                ) : (
                                                    <>
                                                    <Moon className="w-4 h-4" />
                                                    <span >Dark Mode</span>
                                                    </>
                                                )
                                            }
                                    </button>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="cursor-pointer p-0 my-1 rounded-md hover:bg-red-500/10 hover:text-red-600 transition-colors font-medium">
                                    <Logout classname="w-full flex items-center px-3 py-3">
                                        {/* <LogOutIcon className="w-5 h-5"> */}
                                        <LogOut className="w-5 h-5 mr-3 shrink-0"/>
                                        Sign Out
                                    </Logout>
                                </DropdownMenuItem>
                            </div>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}