"use client";

import { Button } from "@/components/ui/Button";

type HeaderProps = {
  onRefresh: () => void;
  isRefreshing: boolean;
};

export function Header({ onRefresh, isRefreshing }: HeaderProps) {
  return (
    <header className="bg-background pt-10 pb-8">
      <div className="mx-auto flex max-w-[760px] items-center justify-between px-6">
        <h1 className="text-2xl font-semibold tracking-tight text-title">Feed Preview</h1>
        <Button onClick={onRefresh} disabled={isRefreshing}>
          {isRefreshing ? "Actualizando..." : "Actualizar"}
        </Button>
      </div>
    </header>
  );
}
