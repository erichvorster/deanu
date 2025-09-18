"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm, FormProvider, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { postJSON } from "@/lib/fetcher";
import { calculateRiskScore } from "@/lib/risk";
import {
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
  step5Schema,
  step6Schema,
  formDataSchema,
  type FormData,
} from "@/lib/validation";
import { Step1 } from "@/components/intake/step1";
import { Step2 } from "@/components/intake/step2";
import { Step3 } from "@/components/intake/step3";
import { Step4 } from "@/components/intake/step4";
import { Step5 } from "@/components/intake/step5";
import { Step6 } from "@/components/intake/step6";
import { ReviewStep } from "@/components/intake/review-step";

const steps = [
  { title: "Client Information", schema: step1Schema },
  { title: "Identity & Residency", schema: step2Schema },
  { title: "Financial & Tax", schema: step3Schema },
  { title: "AML/KYC", schema: step4Schema },
  { title: "Risk Assessment", schema: step5Schema },
  { title: "Review & Consent", schema: null }, // Review step
  { title: "Consent", schema: step6Schema },
];

function IntakeFormInner() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();

  const ref = searchParams.get("ref");

  const methods = useForm<FormData>({
    resolver: zodResolver(formDataSchema),
    mode: "onSubmit",
    defaultValues: {
      // Step 1 - Client Type & Contact
      client_type: "individual",
      client_type_other: "",
      full_name: "",
      email: "",
      cell: "",
      address: "",

      // Step 2 - Identity & Residency
      id_or_passport: "",
      industry: "",
      occupation: "",
      self_employed: false,
      business_names: "",
      employer_name: "",
      employment_start: "",
      sa_citizen: true,
      sa_resident: true,
      resident_country: "",
      dual_citizenship: false,
      dual_countries: "",

      // Step 3 - Financial & Tax
      tin: "",
      annual_income: 0,
      smoker: "no",
      education: "",
      marital_status: "",
      pep: false,

      // Step 4 - AML/KYC
      source_of_funds: [],
      source_of_funds_other: "",
      source_of_wealth: [],
      source_of_wealth_other: "",
      cross_border: false,
      cross_border_countries: "",
      third_party: false,
      third_party_details: "",
      future_transactions: false,
      future_tx_details: "",

      // Step 5 - Risk Assessment
      q1: 3,
      q2: 3,
      q3: 3,
      q4: 3,
      q5: 3,

      // Step 6 - Consent
      consent: false,
      declare_funds: false,
      honeypot: "",
    },
  });

  const { formState: { isValid }, trigger, getValues, watch } = methods;

  const isReviewStep = currentStep === 5;
  const isLastStep = currentStep === steps.length - 1;
  const progress = ((currentStep + 1) / steps.length) * 100;

  const getStepFields = (step: number): FieldPath<FormData>[] => {
    switch (step) {
      case 0: // Step 1
        return ["client_type", "client_type_other", "full_name", "email", "cell", "address"] as FieldPath<FormData>[];
      case 1: // Step 2
        return [
          "id_or_passport",
          "industry",
          "occupation",
          "self_employed",
          "business_names",
          "employer_name",
          "employment_start",
          "sa_citizen",
          "sa_resident",
          "resident_country",
          "dual_citizenship",
          "dual_countries",
        ] as FieldPath<FormData>[];
      case 2: // Step 3
        return ["tin", "annual_income", "smoker", "education", "marital_status", "pep"] as FieldPath<FormData>[];
      case 3: // Step 4
        return [
          "source_of_funds",
          "source_of_funds_other",
          "source_of_wealth",
          "source_of_wealth_other",
          "cross_border",
          "cross_border_countries",
          "third_party",
          "third_party_details",
          "future_transactions",
          "future_tx_details",
        ] as FieldPath<FormData>[];
      case 4: // Step 5
        return ["q1", "q2", "q3", "q4", "q5"] as FieldPath<FormData>[];
      case 6: // Step 6
        return ["consent", "declare_funds", "honeypot"] as FieldPath<FormData>[];
      default:
        return [];
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNext = async () => {
    if (isReviewStep) {
      setCurrentStep(currentStep + 1);
      scrollToTop();
      return;
    }

    const fieldsToValidate = getStepFields(currentStep);
    const isStepValid = await trigger(fieldsToValidate);

    // Always scroll to top to show validation errors or new step content
    scrollToTop();

    if (isStepValid) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      scrollToTop();
    }
  };

  const handleSubmit = async () => {
    const isValid = await trigger();
    if (!isValid) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const formData = getValues();
      const riskData = {
        q1: formData.q1,
        q2: formData.q2,
        q3: formData.q3,
        q4: formData.q4,
        q5: formData.q5,
      };
      const riskResult = calculateRiskScore(riskData);

      const submissionData = {
        ...formData,
        ref: ref || undefined,
        submitted_at: new Date().toISOString(),
        risk_score: riskResult.score,
        risk_band: riskResult.band,
        source_of_funds: Array.isArray(formData.source_of_funds)
          ? formData.source_of_funds
          : [formData.source_of_funds].filter(Boolean),
        source_of_wealth: Array.isArray(formData.source_of_wealth)
          ? formData.source_of_wealth
          : [formData.source_of_wealth].filter(Boolean),
      };

      await postJSON("/api/submit", submissionData);
      router.push("/success");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Submission failed. Please try again.";
      setSubmitError(message);
      scrollToTop(); // Scroll to show error message
    } finally {
      setIsSubmitting(false);
    }
  };

  // Clear errors when navigating to a new step
  useEffect(() => {
    methods.clearErrors();
  }, [currentStep, methods]);

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <Step1 />;
      case 1:
        return <Step2 />;
      case 2:
        return <Step3 />;
      case 3:
        return <Step4 />;
      case 4:
        return <Step5 />;
      case 5:
        return <ReviewStep />;
      case 6:
        return <Step6 />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {steps[currentStep]?.title}
          </h2>

          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-foreground">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm text-muted-foreground">
              {Math.round(progress)}% complete
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <FormProvider {...methods}>
          <Card className="mb-6">
            <CardContent className="pt-6">
              {renderStepContent()}
            </CardContent>
          </Card>
        </FormProvider>

        {submitError && (
          <Alert className="mb-6" variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{submitError}</AlertDescription>
          </Alert>
        )}

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          {isLastStep ? (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center gap-2"
            >
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="flex items-center gap-2"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function IntakePage() {
  return (
    <Suspense fallback={<div className="text-sm text-muted-foreground">Loading…</div>}>
      <IntakeFormInner />
    </Suspense>
  );
}
