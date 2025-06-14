import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useGlobalSheet } from '@/common/hooks/use-global-sheet';
import { useState } from 'react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/common/components/ui/form';
import { Input } from '@/common/components/ui/input';
import { Button } from '@/common/components/ui/button';
import type { AssingServicePayload, Driver } from '@/core/websocket/events';

// Validation schema using yup
const formSchema = yup.object({
  clientName: yup.string().required('Client name is required'),
  clientPhone: yup
    .string()
    .matches(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format (e.g., +1234567890)')
    .required('Client phone is required'),
  clientPickupAddress: yup.string().required('Address is required'),
  clientPickupCity: yup.string().required('City is required'),
  clientPickupZip: yup.string().matches(/^\d{5}$/, 'Zip code must be 5 digits').required('Zip code is required'),
  clientPickupCountry: yup.string().required('Country is required'),
}).required();

interface AssignServiceFormProps {
  driver: Driver;
  onCancel: () => void;
  onAssignService: (payload: Omit<AssingServicePayload, 'token'>) => void;
}

const AssignServiceForm = ({ driver, onCancel, onAssignService }: AssignServiceFormProps) => {
  const { close } = useGlobalSheet();
  const [isLoading, setIsLoading] = useState(false);

  console.log("this is the driver pased", driver)

  // Initialize form with react-hook-form
  const form = useForm({
    resolver: yupResolver(formSchema),
    defaultValues: {
      userId: driver.id,
      serviceId: 0, // Considerar obtener este valor dinámicamente
      clientName: '',
      clientPhone: '',
      clientPickupAddress: '',
      clientPickupCity: '',
      clientPickupZip: '',
      clientPickupCountry: '',
    },
  });

  const handleSubmit = async (data) => {
    setIsLoading(true);
    try {
      console.log('Submitting service assignment:', {
        ...data,
        driverName: `${driver.driver_lastname} ${driver.driver_lastname}`,
      });
      // Usar la función assignService del hook
      onAssignService(data);
      close(); // Cerrar el formulario tras el envío
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Encabezado informativo con el nombre del conductor */}
      <div className="p-4 border-b border-border">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">
          Assign Service to {driver.name} {driver.lastname}
        </h3>
      </div>

      {/* Scrollable Form Content */}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex-1 space-y-12 p-4 overflow-y-auto"
        >
          {/* Hidden fields */}
          <input type="hidden" {...form.register('userId')} value={form.getValues('userId')} />
          <input type="hidden" {...form.register('serviceId')} value={form.getValues('serviceId')} />

          {/* Client Information Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Client Information</h3>
            <FormField
              control={form.control}
              name="clientName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">
                    Client Name <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., John Doe"
                      {...field}
                      className="mt-1 bg-background text-foreground border-border focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="clientPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">
                    Client Phone <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder="e.g., +1234567890"
                      {...field}
                      className="mt-1 bg-background text-foreground border-border focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Pickup Address Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Pickup Address</h3>
            <FormField
              control={form.control}
              name="clientPickupAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">
                    Address <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., 123 Main St"
                      {...field}
                      className="mt-1 bg-background text-foreground border-border focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="clientPickupCity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">
                    City <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Mexico City"
                      {...field}
                      className="mt-1 bg-background text-foreground border-border focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="clientPickupZip"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">
                    Zip Code <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., 12345"
                      {...field}
                      className="mt-1 bg-background text-foreground border-border focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="clientPickupCountry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">
                    Country <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Mexico"
                      {...field}
                      className="mt-1 bg-background text-foreground border-border focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Spacer to ensure content can scroll to the bottom */}
          <div className="h-4"></div>
        </form>
      </Form>

      {/* Sticky Footer with Submit and Cancel Buttons */}
      <div className="sticky bottom-0 bg-background border-t border-border p-4">
        <div className="flex items-center justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            className="flex-1 text-foreground hover:bg-muted"
            onClick={() => {
              onCancel();
              close();
            }}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            disabled={isLoading}
            onClick={form.handleSubmit(handleSubmit)}
          >
            {isLoading ? 'Assigning...' : 'Assign'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AssignServiceForm;