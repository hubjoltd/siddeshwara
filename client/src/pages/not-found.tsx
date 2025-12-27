import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md mx-4 shadow-xl border-0 rounded-3xl">
        <CardContent className="pt-6 pb-6 text-center space-y-4">
          <div className="flex justify-center mb-4">
            <div className="bg-red-100 p-4 rounded-full">
              <AlertCircle className="h-12 w-12 text-red-500" />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 font-display">404 Page Not Found</h1>
          <p className="text-gray-500 mt-2">
            The page you are looking for doesn't exist or has been moved.
          </p>

          <Link href="/">
            <Button className="mt-6 w-full py-6 text-lg rounded-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
              Return Home
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
