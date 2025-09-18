"use client";

import { useFormContext } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { calculateRiskScore, getRiskBandColor } from "@/lib/risk";
import { fieldOptions } from "@/lib/validation";

export function ReviewStep() {
  const { getValues } = useFormContext();
  const data = getValues();

  const riskData = {
    q1: data.q1,
    q2: data.q2,
    q3: data.q3,
    q4: data.q4,
    q5: data.q5,
  };

  const riskResult = calculateRiskScore(riskData);

  const formatValue = (value: unknown): string => {
    if (value === null || value === undefined || value === "") {
      return "Not provided";
    }
    if (typeof value === "boolean") {
      return value ? "Yes" : "No";
    }
    if (Array.isArray(value)) {
      return value.length > 0 ? value.join(", ") : "None selected";
    }
    if (typeof value === "number") {
      return value.toLocaleString();
    }
    return String(value);
  };

  const getClientTypeLabel = (type: string) => {
    return fieldOptions.clientType.find(opt => opt.value === type)?.label || type;
  };

  const getSmokerLabel = (smoker: string) => {
    return fieldOptions.smoker.find(opt => opt.value === smoker)?.label || smoker;
  };

  const getEducationLabel = (education: string) => {
    return fieldOptions.education.find(opt => opt.value === education)?.label || education;
  };

  const getMaritalStatusLabel = (status: string) => {
    return fieldOptions.maritalStatus.find(opt => opt.value === status)?.label || status;
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Review Your Information
        </h3>
        <p className="text-muted-foreground text-sm">
          Please review all information below before submitting your application.
        </p>
      </div>

      {/* Risk Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Risk Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium">Risk Score:</span>
            <span className="text-lg font-bold">{riskResult.score}/25</span>
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium">Risk Band:</span>
            <Badge className={getRiskBandColor(riskResult.band)}>
              {riskResult.band}
            </Badge>
          </div>
          <p className="text-sm text-gray-600">{riskResult.description}</p>
        </CardContent>
      </Card>

      {/* Client Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Client Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm font-medium text-gray-500">Client Type:</span>
              <p className="text-sm">{getClientTypeLabel(data.client_type)}</p>
            </div>
            {data.client_type === "other" && (
              <div>
                <span className="text-sm font-medium text-gray-500">Specified Type:</span>
                <p className="text-sm">{formatValue(data.client_type_other)}</p>
              </div>
            )}
          </div>
          <Separator />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm font-medium text-gray-500">Full Name:</span>
              <p className="text-sm">{formatValue(data.full_name)}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">Email:</span>
              <p className="text-sm">{formatValue(data.email)}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm font-medium text-gray-500">Cell Phone:</span>
              <p className="text-sm">{formatValue(data.cell)}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">ID/Passport:</span>
              <p className="text-sm">{formatValue(data.id_or_passport)}</p>
            </div>
          </div>
          <div>
            <span className="text-sm font-medium text-gray-500">Address:</span>
            <p className="text-sm">{formatValue(data.address)}</p>
          </div>
        </CardContent>
      </Card>

      {/* Employment & Identity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Employment & Identity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm font-medium text-gray-500">Industry:</span>
              <p className="text-sm">{formatValue(data.industry)}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">Occupation:</span>
              <p className="text-sm">{formatValue(data.occupation)}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm font-medium text-gray-500">Self-Employed:</span>
              <p className="text-sm">{formatValue(data.self_employed)}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">
                {data.self_employed ? "Business Names:" : "Employer:"}
              </span>
              <p className="text-sm">
                {formatValue(data.self_employed ? data.business_names : data.employer_name)}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm font-medium text-gray-500">Employment Start:</span>
              <p className="text-sm">{formatValue(data.employment_start)}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">SA Citizen:</span>
              <p className="text-sm">{formatValue(data.sa_citizen)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Financial Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm font-medium text-gray-500">Annual Income:</span>
              <p className="text-sm">R {formatValue(data.annual_income)}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">Tax Number:</span>
              <p className="text-sm">{formatValue(data.tin)}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm font-medium text-gray-500">Education:</span>
              <p className="text-sm">{getEducationLabel(data.education)}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">Marital Status:</span>
              <p className="text-sm">{getMaritalStatusLabel(data.marital_status)}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm font-medium text-gray-500">Smoker:</span>
              <p className="text-sm">{getSmokerLabel(data.smoker)}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">PEP:</span>
              <p className="text-sm">{formatValue(data.pep)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AML/KYC Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">AML/KYC Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <span className="text-sm font-medium text-gray-500">Source of Funds:</span>
            <p className="text-sm">{formatValue(data.source_of_funds)}</p>
            {data.source_of_funds?.includes("Other") && data.source_of_funds_other && (
              <p className="text-sm text-gray-600">Other: {data.source_of_funds_other}</p>
            )}
          </div>
          <div>
            <span className="text-sm font-medium text-gray-500">Source of Wealth:</span>
            <p className="text-sm">{formatValue(data.source_of_wealth)}</p>
            {data.source_of_wealth?.includes("Other") && data.source_of_wealth_other && (
              <p className="text-sm text-gray-600">Other: {data.source_of_wealth_other}</p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm font-medium text-gray-500">Cross-border flows:</span>
              <p className="text-sm">{formatValue(data.cross_border)}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">Third-party transactions:</span>
              <p className="text-sm">{formatValue(data.third_party)}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
