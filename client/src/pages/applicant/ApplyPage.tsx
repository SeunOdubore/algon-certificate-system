// src/pages/applicant/ApplyPage.tsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import { getStates, getLocalGovernments } from '../../api/states';
import { submitApplication } from '../../api/applications';
import { Input } from '../../components/ui/Input';
import { Select, SelectOption } from '../../components/ui/Select';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Toast } from '../../components/ui/Toast';

// Validation schema
const applicationSchema = z.object({
  stateId: z.string().min(1, 'State is required'),
  localGovId: z.string().min(1, 'Local Government is required'),
  fullName: z.string().min(2, 'Full name is required'),
  phoneNumber: z.string().min(10, 'Valid phone number is required'),
  email: z.string().email('Invalid email address'),
  village: z.string().min(2, 'Village name is required'),
  landmarks: z.string().min(5, 'Please describe landmarks in your village'),
  traditionalRulerDoc: z.any(),
});

type ApplicationForm = z.infer<typeof applicationSchema>;

const ApplyPage = () => {
  const [toast, setToast] = useState<{ id: string; title: string; description: string; variant: 'success' | 'error' } | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
    trigger
  } = useForm<ApplicationForm>({
    resolver: zodResolver(applicationSchema)
  });

  const stateId = watch('stateId');
  const localGovId = watch('localGovId');

  // Fetch states
  const { data: states = [], isLoading: statesLoading } = useQuery({
    queryKey: ['states'],
    queryFn: getStates
  });

  // Fetch LGAs when state is selected
  const {  localGovs = [], isLoading: lgLoading } = useQuery({
    queryKey: ['localGovernments', stateId],
    queryFn: () => getLocalGovernments(Number(stateId)),
    enabled: !!stateId
  });

  const submitMutation = useMutation({
    mutationFn: submitApplication,
    onSuccess: () => {
      setToast({
        id: 'submit-success',
        title: 'Application Submitted',
        description: 'Your certificate application has been received. An LG Admin will review it shortly.',
        variant: 'success'
      });
    },
    onError: () => {
      setToast({
        id: 'submit-error',
        title: 'Submission Failed',
        description: 'Failed to submit application. Please try again.',
        variant: 'error'
      });
    }
  });

  const onSubmit = (data: ApplicationForm) => {
    const formData = new FormData();
    
    // Append all fields
    Object.entries(data).forEach(([key, value]) => {
      if (key !== 'traditionalRulerDoc') {
        formData.append(key, value);
      }
    });
    
    // Append file
    if (data.traditionalRulerDoc?.[0]) {
      formData.append('traditionalRulerDoc', data.traditionalRulerDoc[0]);
    }
    
    submitMutation.mutate(formData);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue('traditionalRulerDoc', e.target.files);
      trigger('traditionalRulerDoc');
      
      // Create preview for images
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => {
          setFilePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setFilePreview(null);
      }
    }
  };

  const stateOptions: SelectOption[] = states.map(state => ({
    value: state.id.toString(),
    label: state.name
  }));

  const localGovOptions: SelectOption[] = localGovs.map(lg => ({
    value: lg.id.toString(),
    label: `${lg.name} ${lg.isLCDA ? '(LCDA)' : ''}`
  }));

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Local Government of Origin Certificate</h1>
        <p className="mt-2 text-lg text-gray-600">Apply for your certificate of indigeneship</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Certificate Application</CardTitle>
          <CardDescription>
            Fill in the form below to apply for your Local Government of Origin Certificate. 
            All fields marked with * are required.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* State and LGA Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="State *"
                options={stateOptions}
                error={errors.stateId?.message}
                containerClassName="w-full"
                {...register('stateId')}
                disabled={statesLoading}
              />
              
              <Select
                label="Local Government *"
                options={localGovOptions}
                error={errors.localGovId?.message}
                containerClassName="w-full"
                {...register('localGovId')}
                disabled={!stateId || lgLoading}
              />
            </div>

            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name *"
                error={errors.fullName?.message}
                {...register('fullName')}
              />
              
              <Input
                label="Phone Number *"
                type="tel"
                error={errors.phoneNumber?.message}
                {...register('phoneNumber')}
              />
              
              <Input
                label="Email *"
                type="email"
                error={errors.email?.message}
                {...register('email')}
              />
            </div>

            {/* Village Information */}
            <Input
              label="Village *"
              error={errors.village?.message}
              {...register('village')}
            />
            
            <Input
              label="Landmarks in your Village *"
              helperText="Describe notable landmarks (e.g., rivers, hills, markets, schools)"
              error={errors.landmarks?.message}
              {...register('landmarks')}
            />

            {/* Document Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Document from Traditional Ruler *
              </label>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {errors.traditionalRulerDoc && (
                <p className="mt-1 text-sm text-red-600">Document is required</p>
              )}
              
              {/* File Preview */}
              {filePreview && (
                <div className="mt-2">
                  <img 
                    src={filePreview} 
                    alt="Document preview" 
                    className="max-h-40 rounded-lg border"
                  />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button 
                type="submit" 
                size="lg" 
                className="w-full"
                isLoading={submitMutation.isPending}
                disabled={submitMutation.isPending}
              >
                {submitMutation.isPending ? 'Submitting...' : 'Submit Application'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50">
          <Toast
            id={toast.id}
            title={toast.title}
            description={toast.description}
            variant={toast.variant}
            onOpenChange={(open) => !open && setToast(null)}
          />
        </div>
      )}
    </div>
  );
};

export default ApplyPage;