"use client";

import { useFormContext } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ShieldCheck } from "lucide-react";

export function Step6() {
  const { control } = useFormContext();

  return (
    <div className="space-y-6">
      <Alert>
        <ShieldCheck className="h-4 w-4" />
        <AlertDescription>
          Please review and accept the following declarations to complete your application.
        </AlertDescription>
      </Alert>

      <FormField
        control={control}
        name="consent"
        render={({ field }) => (
          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <div className="space-y-1 leading-none">
              <FormLabel className="text-sm font-medium">
                POPIA Consent *
              </FormLabel>
              <p className="text-sm text-muted-foreground">
                I hereby consent to the collection, processing, and use of my personal information
                in accordance with the Protection of Personal Information Act (POPIA) for the
                purposes of financial advisory services, KYC/FICA compliance, and investment
                account management. I understand that my information will be kept confidential
                and used only for legitimate business purposes.
              </p>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="declare_funds"
        render={({ field }) => (
          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <div className="space-y-1 leading-none">
              <FormLabel className="text-sm font-medium">
                Declaration of Source of Funds *
              </FormLabel>
              <p className="text-sm text-muted-foreground">
                I hereby declare that the information provided regarding the source of my funds
                and wealth is true, complete, and accurate to the best of my knowledge. I understand
                that this information is required for Anti-Money Laundering (AML) compliance and
                that providing false information may result in the termination of services and
                potential legal action.
              </p>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Honeypot field - hidden from users */}
      <FormField
        control={control}
        name="honeypot"
        render={({ field }) => (
          <FormItem className="hidden">
            <FormControl>
              <input
                type="text"
                {...field}
                tabIndex={-1}
                autoComplete="off"
                style={{ display: "none" }}
              />
            </FormControl>
          </FormItem>
        )}
      />

      <div className="bg-muted/50 border rounded-lg p-4">
        <h4 className="font-medium text-foreground mb-2">Next Steps</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Your information will be securely transmitted to your financial advisor</li>
          <li>• You will receive a confirmation email within 24 hours</li>
          <li>• Your advisor will contact you to schedule a consultation</li>
          <li>• All information is encrypted and stored securely</li>
        </ul>
      </div>
    </div>
  );
}