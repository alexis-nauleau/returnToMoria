"use client";

import { Step } from "@/src/lib/types";
import { useState } from "react";

export function StepList({ steps, title }: { steps: Step[], title: string }) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStep = (index: number) => {
    setCompletedSteps(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="p-6 bg-card rounded-lg shadow-lg mb-8">
      <h2 className="text-2xl font-bold mb-6 text-primary">{title}</h2>
      <div className="space-y-6">
        {steps.map((step, index) => (
          <div key={index} className="relative">
            <div className="flex items-start gap-4">
              <div className="relative flex-shrink-0">
                <button
                  onClick={() => toggleStep(index)}
                  className="mt-1 w-8 h-8 rounded-full bg-yellow-700 flex items-center justify-center transition-all duration-200"
                >
                  <div className="w-6 h-6 bg-gray-900 rounded-full flex items-center justify-center">
                    <span className="font-bold text-white text-sm">{index + 1}</span>
                  </div>
                </button>
              </div>
              <div className="flex-grow pt-2">
                <div 
                  className={`font-medium ${
                    completedSteps.includes(index) 
                      ? "text-muted-foreground line-through" 
                      : "text-foreground"
                  }`}
                >
                  {step.title}
                </div>
                {step.description && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                )}
                {step.substeps && (
                  <ul className="mt-3 ml-4 space-y-2">
                    {step.substeps.map((substep, subIndex) => (
                      <li 
                        key={subIndex}
                        className="text-sm text-muted-foreground list-disc"
                      >
                        {substep}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className="absolute left-4 top-10 w-[2px] h-[calc(100%_-_1rem)] bg-gray-900" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}