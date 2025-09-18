import { CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <CheckCircle className="h-16 w-16 text-green-600 dark:text-green-400" />
          </div>
          <CardTitle className="text-2xl font-bold text-foreground">
            Thank You!
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-foreground text-lg">
            Your KYC/FICA information has been successfully submitted.
          </p>
          <p className="text-muted-foreground text-sm">
            Your financial advisor will review your information and contact you shortly to discuss your investment options.
          </p>
          <p className="text-muted-foreground text-sm">
            If you have any questions in the meantime, please don&apos;t hesitate to reach out to your advisor directly.
          </p>
          <div className="pt-4">
            <Link href="/">
              <Button variant="outline" className="w-full">
                Return to Home
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}