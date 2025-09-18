"use client";

import { useFormContext } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { fieldOptions } from "@/lib/validation";

export function Step4() {
  const { control, watch } = useFormContext();
  const sourceOfFunds = watch("source_of_funds") || [];
  const sourceOfWealth = watch("source_of_wealth") || [];
  const crossBorder = watch("cross_border");
  const thirdParty = watch("third_party");
  const futureTransactions = watch("future_transactions");

  return (
    <div className="space-y-6">
      <FormField
        control={control}
        name="source_of_funds"
        render={() => (
          <FormItem>
            <div className="mb-4">
              <FormLabel className="text-base">Source of Funds</FormLabel>
              <FormMessage />
            </div>
            {fieldOptions.sourceOfFunds.map((item) => (
              <FormField
                key={item}
                control={control}
                name="source_of_funds"
                render={({ field }) => {
                  return (
                    <FormItem
                      key={item}
                      className="flex flex-row items-start space-x-3 space-y-0"
                    >
                      <FormControl>
                        <Checkbox
                          checked={field.value?.includes(item)}
                          onCheckedChange={(checked) => {
                            return checked
                              ? field.onChange([...field.value, item])
                              : field.onChange(
                                  field.value?.filter(
                                    (value: string) => value !== item
                                  )
                                );
                          }}
                        />
                      </FormControl>
                      <FormLabel className="font-normal">
                        {item}
                      </FormLabel>
                    </FormItem>
                  );
                }}
              />
            ))}
          </FormItem>
        )}
      />

      {sourceOfFunds.includes("Other") && (
        <FormField
          control={control}
          name="source_of_funds_other"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Other Source of Funds - Please Specify</FormLabel>
              <FormControl>
                <Input placeholder="Specify other source of funds" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      <FormField
        control={control}
        name="source_of_wealth"
        render={() => (
          <FormItem>
            <div className="mb-4">
              <FormLabel className="text-base">Source of Wealth</FormLabel>
              <FormMessage />
            </div>
            {fieldOptions.sourceOfWealth.map((item) => (
              <FormField
                key={item}
                control={control}
                name="source_of_wealth"
                render={({ field }) => {
                  return (
                    <FormItem
                      key={item}
                      className="flex flex-row items-start space-x-3 space-y-0"
                    >
                      <FormControl>
                        <Checkbox
                          checked={field.value?.includes(item)}
                          onCheckedChange={(checked) => {
                            return checked
                              ? field.onChange([...field.value, item])
                              : field.onChange(
                                  field.value?.filter(
                                    (value: string) => value !== item
                                  )
                                );
                          }}
                        />
                      </FormControl>
                      <FormLabel className="font-normal">
                        {item}
                      </FormLabel>
                    </FormItem>
                  );
                }}
              />
            ))}
          </FormItem>
        )}
      />

      {sourceOfWealth.includes("Other") && (
        <FormField
          control={control}
          name="source_of_wealth_other"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Other Source of Wealth - Please Specify</FormLabel>
              <FormControl>
                <Input placeholder="Specify other source of wealth" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      <FormField
        control={control}
        name="cross_border"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Do you expect cross-border money flows?</FormLabel>
            <FormControl>
              <RadioGroup
                onValueChange={(value) => field.onChange(value === "true")}
                value={field.value ? "true" : "false"}
                className="flex flex-col space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id="cross_border_yes" />
                  <FormLabel htmlFor="cross_border_yes" className="font-normal">
                    Yes
                  </FormLabel>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id="cross_border_no" />
                  <FormLabel htmlFor="cross_border_no" className="font-normal">
                    No
                  </FormLabel>
                </div>
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {crossBorder && (
        <FormField
          control={control}
          name="cross_border_countries"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Cross-border Countries</FormLabel>
              <FormControl>
                <Input placeholder="List countries for cross-border transactions" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      <FormField
        control={control}
        name="third_party"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Will there be third-party payers or payees?</FormLabel>
            <FormControl>
              <RadioGroup
                onValueChange={(value) => field.onChange(value === "true")}
                value={field.value ? "true" : "false"}
                className="flex flex-col space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id="third_party_yes" />
                  <FormLabel htmlFor="third_party_yes" className="font-normal">
                    Yes
                  </FormLabel>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id="third_party_no" />
                  <FormLabel htmlFor="third_party_no" className="font-normal">
                    No
                  </FormLabel>
                </div>
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {thirdParty && (
        <FormField
          control={control}
          name="third_party_details"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Third Party Details</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Provide details about third-party payers or payees"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      <FormField
        control={control}
        name="future_transactions"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Do you expect future transactions beyond regular contributions?</FormLabel>
            <FormControl>
              <RadioGroup
                onValueChange={(value) => field.onChange(value === "true")}
                value={field.value ? "true" : "false"}
                className="flex flex-col space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id="future_transactions_yes" />
                  <FormLabel htmlFor="future_transactions_yes" className="font-normal">
                    Yes
                  </FormLabel>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id="future_transactions_no" />
                  <FormLabel htmlFor="future_transactions_no" className="font-normal">
                    No
                  </FormLabel>
                </div>
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {futureTransactions && (
        <FormField
          control={control}
          name="future_tx_details"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Future Transaction Details</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe expected future transactions"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}
    </div>
  );
}