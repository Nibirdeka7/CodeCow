"use client"

import React, { useState } from "react"
import { signIn } from "@/lib/auth-client"

const LoginUi = () => {
  const [isLoading, setIsLoading] = useState(false)

  const handleGithubLogin = async () => {
    setIsLoading(true)
    try {
      await signIn.social({
        provider: "github",
      })
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">

      <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 shadow-lg">

        {/* Heading */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-foreground">
            Welcome Back to CodeCow
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Login to continue to your account
          </p>
        </div>

        {/* GitHub Login */}
        <button
          onClick={handleGithubLogin}
          disabled={isLoading}
          className="
            flex w-full items-center justify-center gap-3
            rounded-lg
            bg-primary
            text-primary-foreground
            py-3
            font-medium
            transition
            hover:opacity-90
            active:scale-[0.98]
            disabled:opacity-60
          "
        >
          {/* Github Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38
            0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
            -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87
            2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95
            0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12
            0 0 .67-.21 2.2.82A7.68 7.68 0 0 1 8 4.79
            c.68 0 1.36.09 2 .26
            1.53-1.04 2.2-.82 2.2-.82
            .44 1.1.16 1.92.08 2.12
            .51.56.82 1.27.82 2.15
            0 3.07-1.87 3.75-3.65 3.95
            .29.25.54.73.54 1.48
            0 1.07-.01 1.93-.01 2.2
            0 .21.15.46.55.38
            A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
          </svg>

          {isLoading ? "Signing in..." : "Continue with GitHub"}
        </button>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-border"></div>
          <span className="text-xs text-muted-foreground">
            Secure authentication
          </span>
          <div className="h-px flex-1 bg-border"></div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          Powered by GitHub OAuth
        </p>

      </div>
    </div>
  )
}

export default LoginUi