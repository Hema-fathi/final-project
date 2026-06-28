import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { enrollmentService } from '../enrollment/services/enrollment.service';
import { useAppContext } from '../../providers/AppProvider';
import { motion } from 'framer-motion';
import { Check, X, Clock, User, BookOpen } from 'lucide-react';
import type { EnrollmentResponseDto } from '../../types/api/enrollment';

export default function EnrollmentRequestsList() {
  const { displayToast } = useAppContext();
  const queryClient = useQueryClient();

  const { data: requestsResponse, isLoading } = useQuery({
    queryKey: ['instructor-enrollment-requests'],
    queryFn: () => enrollmentService.getPendingRequests(),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'InProgress' | 'Rejected' }) =>
      enrollmentService.updateStatus(id, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['instructor-enrollment-requests'] });
      displayToast(
        variables.status === 'InProgress'
          ? 'تم قبول الطالب بنجاح'
          : 'تم رفض طلب الانضمام'
      );
    },
    onError: () => {
      displayToast('حدث خطأ أثناء تحديث حالة الطلب');
    },
  });

  const requests = requestsResponse?.data ?? [];

  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl border border-amber-200/85 p-6 sm:p-8 shadow-xs space-y-6 text-center">
        <p className="text-stone-500">جاري تحميل الطلبات...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-amber-200/85 p-6 sm:p-8 shadow-xs space-y-6">
      <div>
        <h2 className="text-base font-extrabold text-orange-700 font-serif">
          طلبات الانضمام المعلقة
        </h2>
        <p className="text-xs text-stone-500 leading-relaxed font-light">
          قم بمراجعة والموافقة على الطلاب الذين يرغبون بالانضمام لدوراتك.
        </p>
      </div>

      {requests.length === 0 ? (
        <div className="text-center py-12 text-stone-400 text-sm">
          لا توجد طلبات انضمام معلقة حالياً.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requests.map((req: EnrollmentResponseDto) => (
            <motion.div
              key={req.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-stone-50 border border-stone-200 rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-2 h-full bg-orange-400" />
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-stone-800">
                    <User className="w-4 h-4 text-orange-600" />
                    <span className="font-bold text-sm">طالب جديد</span>
                  </div>
                  <div className="flex items-center gap-2 text-stone-500 text-xs">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{req.courseTitle}</span>
                  </div>
                  <div className="flex items-center gap-2 text-stone-400 text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {new Date(req.enrolledAt).toLocaleDateString('ar-SA')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-2">
                <button
                  onClick={() =>
                    updateStatusMutation.mutate({ id: req.id, status: 'InProgress' })
                  }
                  disabled={updateStatusMutation.isPending}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 rounded-xl text-xs transition flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  <Check className="w-4 h-4" />
                  <span>قبول</span>
                </button>
                <button
                  onClick={() =>
                    updateStatusMutation.mutate({ id: req.id, status: 'Rejected' })
                  }
                  disabled={updateStatusMutation.isPending}
                  className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 font-bold py-2 rounded-xl text-xs transition flex items-center justify-center gap-1.5 border border-red-200 disabled:opacity-50"
                >
                  <X className="w-4 h-4" />
                  <span>رفض</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
