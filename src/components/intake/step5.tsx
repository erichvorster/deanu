"use client";

import { useFormContext, type FieldPath } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { riskQuestions } from "@/lib/risk";
import type { FormData } from "@/lib/validation";

export function Step5() {
  const { control } = useFormContext();

  return (
    <div className="space-y-8">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Risk Assessment
        </h3>
        <p className="text-muted-foreground text-sm">
          Please answer the following questions to help us understand your investment risk profile.
        </p>
      </div>

      {riskQuestions.map((question, index) => (
        <FormField
          key={question.id}
          control={control}
          name={question.id as FieldPath<FormData>}
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel className="text-base font-medium">
                {index + 1}. {question.question}
              </FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={(value) => field.onChange(parseInt(value))}
                  value={field.value?.toString()}
                  className="grid grid-cols-1 gap-3"
                >
                  {question.options.map((option) => (
                    <div
                      key={option.value}
                      className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-muted/50"
                    >
                      <RadioGroupItem
                        value={option.value.toString()}
                        id={`${question.id}_${option.value}`}
                        className="mt-1"
                      />
                      <FormLabel
                        htmlFor={`${question.id}_${option.value}`}
                        className="font-normal leading-relaxed cursor-pointer flex-1"
                      >
                        {option.label}
                      </FormLabel>
                    </div>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      ))}
    </div>
  );
}
