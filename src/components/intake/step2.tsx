"use client";

import { useFormContext } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fieldOptions } from "@/lib/validation";

export function Step2() {
  const { control, watch } = useFormContext();
  const selfEmployed = watch("self_employed");
  const saCitizen = watch("sa_citizen");
  const saResident = watch("sa_resident");
  const dualCitizenship = watch("dual_citizenship");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={control}
          name="id_or_passport"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ID or Passport Number</FormLabel>
              <FormControl>
                <Input placeholder="Enter ID or passport number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="industry"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Industry</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {fieldOptions.industry.map((industry) => (
                    <SelectItem key={industry} value={industry}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={control}
        name="occupation"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Occupation</FormLabel>
            <FormControl>
              <Input placeholder="Enter your occupation/job title" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="self_employed"
        render={({ field }) => (
          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <div className="space-y-1 leading-none">
              <FormLabel>I am self-employed</FormLabel>
            </div>
          </FormItem>
        )}
      />

      {selfEmployed ? (
        <FormField
          control={control}
          name="business_names"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Business Name(s)</FormLabel>
              <FormControl>
                <Input placeholder="Enter business name(s)" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      ) : (
        <FormField
          control={control}
          name="employer_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Employer Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter your employer's name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      <FormField
        control={control}
        name="employment_start"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Employment Start Date</FormLabel>
            <FormControl>
              <Input
                type="month"
                placeholder="YYYY-MM"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="sa_citizen"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Are you a South African citizen?</FormLabel>
            <FormControl>
              <RadioGroup
                onValueChange={(value) => field.onChange(value === "true")}
                value={field.value ? "true" : "false"}
                className="flex flex-col space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id="sa_citizen_yes" />
                  <FormLabel htmlFor="sa_citizen_yes" className="font-normal">
                    Yes
                  </FormLabel>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id="sa_citizen_no" />
                  <FormLabel htmlFor="sa_citizen_no" className="font-normal">
                    No
                  </FormLabel>
                </div>
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {!saCitizen && (
        <FormField
          control={control}
          name="sa_resident"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Are you a South African resident?</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={(value) => field.onChange(value === "true")}
                  value={field.value ? "true" : "false"}
                  className="flex flex-col space-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="true" id="sa_resident_yes" />
                    <FormLabel htmlFor="sa_resident_yes" className="font-normal">
                      Yes
                    </FormLabel>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="false" id="sa_resident_no" />
                    <FormLabel htmlFor="sa_resident_no" className="font-normal">
                      No
                    </FormLabel>
                  </div>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      {!saCitizen && saResident === false && (
        <FormField
          control={control}
          name="resident_country"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country of Residence</FormLabel>
              <FormControl>
                <Input placeholder="Enter your country of residence" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      <FormField
        control={control}
        name="dual_citizenship"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Do you hold dual citizenship?</FormLabel>
            <FormControl>
              <RadioGroup
                onValueChange={(value) => field.onChange(value === "true")}
                value={field.value ? "true" : "false"}
                className="flex flex-col space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id="dual_citizenship_yes" />
                  <FormLabel htmlFor="dual_citizenship_yes" className="font-normal">
                    Yes
                  </FormLabel>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id="dual_citizenship_no" />
                  <FormLabel htmlFor="dual_citizenship_no" className="font-normal">
                    No
                  </FormLabel>
                </div>
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {dualCitizenship && (
        <FormField
          control={control}
          name="dual_countries"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Other Citizenship Countries</FormLabel>
              <FormControl>
                <Input placeholder="Enter countries of other citizenships" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}
    </div>
  );
}