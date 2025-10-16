// src/pages/applicant/VerifyPage.tsx
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { verifyCertificate } from '../../api/applications';
import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

const VerifyPage = () => {
  const [controlNumber, setControlNumber] = useState('');
  const {
    data: verificationResult,
    isLoading,
    isError,
    refetch,
    isFetching
  } = useQuery({
    queryKey: ['verify', controlNumber],
    queryFn: () => verifyCertificate(controlNumber),
    enabled: false, // Only run when user clicks "Verify"
    retry: false
  });

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (controlNumber.trim()) {
      refetch();
    }
  };

  const isValidControlNumber = (value: string): boolean => {
    // ALGON control number format: 2-letter state + 3-letter LGA + 5+ chars
    const regex = /^[A-Z]{2}[A-Z]{3}.*$/;
    return regex.test(value);
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Verify Certificate</h1>
        <p className="mt-2 text-lg text-gray-600">
          Enter your certificate control number to verify its authenticity
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Certificate Verification</CardTitle>
          <CardDescription>
            Your control number can be found on your issued certificate. 
            Format: <code className="bg-gray-100 px-1 rounded">ABABA12345XYZ</code>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleVerify} className="space-y-6">
            <Input
              label="Certificate Control Number"
              value={controlNumber}
              onChange={(e) => setControlNumber(e.target.value.toUpperCase())}
              placeholder="e.g., ABABA12345XYZ"
              error={
                controlNumber && !isValidControlNumber(controlNumber)
                  ? 'Invalid format. Should start with 2 state letters + 3 LGA letters'
                  : undefined
              }
              helperText="Example: AB (Abia) + ABA (Aba) + unique code"
            />
            
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={!controlNumber || !isValidControlNumber(controlNumber)}
              isLoading={isFetching}
            >
              {isFetching ? 'Verifying...' : 'Verify Certificate'}
            </Button>
          </form>

          {/* Verification Result */}
          {isError && (
            <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="flex">
                <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Certificate Not Found</h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>The control number you entered is invalid or does not exist in our system.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {verificationResult && (
            <div className={`mt-6 p-4 rounded-lg border ${
              verificationResult.valid 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex">
                {verificationResult.valid ? (
                  <>
                    <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-green-800">Valid Certificate</h3>
                      <div className="mt-2 text-sm text-green-700 space-y-1">
                        <p><span className="font-medium">Name:</span> {verificationResult.data.fullName}</p>
                        <p><span className="font-medium">Village:</span> {verificationResult.data.village}</p>
                        <p><span className="font-medium">Local Government:</span> {verificationResult.data.localGovernment}</p>
                        <p><span className="font-medium">State:</span> {verificationResult.data.state}</p>
                        <p><span className="font-medium">Issue Date:</span> {new Date(verificationResult.data.issueDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">Invalid Certificate</h3>
                      <div className="mt-2 text-sm text-red-700">
                        <p>This certificate is not valid or has been revoked.</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default VerifyPage;