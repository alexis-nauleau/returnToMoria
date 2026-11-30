"use client";

import { StepList } from "@/src/app/components/StepList";
import { gameSteps, completionTasks } from "@/src/app/data/game-step";

export default function objectifsPage() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <StepList title="Étapes de l'histoire du jeu" steps={gameSteps} />
        <StepList title="Compléter le jeu" steps={completionTasks} />
      </div>
    </div>
  );
}