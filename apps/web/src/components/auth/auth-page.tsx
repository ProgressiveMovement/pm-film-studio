import { type ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Card } from "../ui/card";
import { hasAuthEntered, markAuthEntered } from "./auth-entrance";
import { AuthLegalFooter } from "./auth-legal-footer";

type AuthPageProps = {
  title: string;
  description?: ReactNode;
  notice?: ReactNode;
  children?: ReactNode;
};

export function AuthPage({
  title,
  description,
  notice,
  children,
}: AuthPageProps) {
  const [isEntering] = useState(() => !hasAuthEntered());

  useEffect(markAuthEntered, []);

  return (
    <main
      className={cn(
        "h-svh w-full overflow-y-auto bg-background",
        isEntering && "motion-shell-enter",
      )}
    >
      <div className="flex min-h-full flex-col items-center">
        <div className="flex w-full grow flex-col items-center justify-center px-4 py-12 sm:px-6">
          <div
            className={cn(
              "flex w-full max-w-sm flex-col gap-4",
              isEntering && "motion-shell-rise",
            )}
          >
            <Card className="p-6 sm:p-9">
              <div className="flex flex-col gap-5 pb-8">
                <div className="flex flex-col gap-1.5">
                  <h1 className="font-semibold text-[22px] text-foreground leading-7 tracking-[-0.02em]">
                    {title}
                  </h1>
                  {description ? (
                    <p className="text-muted-foreground text-sm">
                      {description}
                    </p>
                  ) : null}
                </div>
                {notice}
              </div>
              {children}
            </Card>
          </div>
        </div>
        <AuthLegalFooter />
      </div>
    </main>
  );
}
