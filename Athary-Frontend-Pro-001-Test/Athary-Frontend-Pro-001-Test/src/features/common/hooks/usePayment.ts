import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { paymentService } from '@/features/cart/services/payment.service';
import { queryKeys } from '@/lib/query-keys';

export function usePayment() {
  const queryClient = useQueryClient();

  const methodsQuery = useQuery({
    queryKey: queryKeys.payments.methods(),
    queryFn: () => paymentService.getPaymentMethods(),
  });

  const processPaymentMutation = useMutation({
    mutationFn: ({ orderId, data }: { orderId: string; data: { paymentMethodId: string } }) =>
      paymentService.processPayment(orderId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.payments.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
    },
  });

  return {
    methods: methodsQuery.data?.data,
    isMethodsLoading: methodsQuery.isLoading,
    processPayment: processPaymentMutation.mutate,
    processPaymentAsync: processPaymentMutation.mutateAsync,
    isProcessPaymentPending: processPaymentMutation.isPending,
  };
}
