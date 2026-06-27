import api from '@/lib/api';
import type { ApiResponse, PagedList } from '@/types/api/envelope';
import type { CouponResponseDto } from '@/types/api/coupon';
import type { RefundResponseDto } from '@/types/api/refund';
import type { PaymentMethodResponse } from '@/types/api/payment';
import type { InstructorRequestDto } from '@/types/api/instructorRequest';

export interface CreateCouponRequest {
  code: string;
  description?: string;
  discountType: string;
  discountValue: number;
  maxUses?: number;
  validFrom: string;
  validUntil: string;
}

export interface AdminUserDto {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  isBlocked: boolean;
  createdAt: string;
}

export const adminService = {
  // Dashboard
  getDashboardOverview: () =>
    api.get<ApiResponse<import('@/types/api/dashboard').AdminOverviewDto>>('/admin/dashboard/overview').then((r) => r.data),

  getDashboardRevenue: (months = 12) =>
    api.get<ApiResponse<import('@/types/api/dashboard').MonthlyRevenueDto[]>>(`/admin/dashboard/revenue?months=${months}`).then((r) => r.data),

  getDashboardUserGrowth: (months = 6) =>
    api.get<ApiResponse<import('@/types/api/dashboard').UserGrowthDto[]>>(`/admin/dashboard/user-growth?months=${months}`).then((r) => r.data),

  getDashboardEnrollmentTrends: (months = 12) =>
    api.get<ApiResponse<import('@/types/api/dashboard').EnrollmentTrendDto[]>>(`/admin/dashboard/enrollment-trends?months=${months}`).then((r) => r.data),

  // Courses
  getPendingCourses: () =>
    api.get<ApiResponse<import('@/types/api/course').CourseSummaryDto[]>>('/admin/courses/pending').then((r) => r.data),

  approveCourse: (id: string) =>
    api.post<ApiResponse>(`/admin/courses/${id}/approve`).then((r) => r.data),

  rejectCourse: (id: string, data: { reason: string }) =>
    api.post<ApiResponse>(`/admin/courses/${id}/reject`, data).then((r) => r.data),

  archiveCourse: (id: string) =>
    api.post<ApiResponse>(`/admin/courses/${id}/archive`).then((r) => r.data),

  // Coupons
  getCoupons: () =>
    api.get<ApiResponse<CouponResponseDto[]>>('/admin/coupons').then((r) => r.data),

  createCoupon: (data: CreateCouponRequest) =>
    api.post<ApiResponse<CouponResponseDto>>('/admin/coupons', data).then((r) => r.data),

  toggleCoupon: (id: string) =>
    api.put<ApiResponse>(`/admin/coupons/${id}/toggle`).then((r) => r.data),

  deleteCoupon: (id: string) =>
    api.delete<ApiResponse>(`/admin/coupons/${id}`).then((r) => r.data),

  // Payment Methods
  getPaymentMethods: () =>
    api.get<ApiResponse<PaymentMethodResponse[]>>('/admin/payment-methods').then((r) => r.data),

  togglePaymentMethod: (id: string) =>
    api.patch<ApiResponse>(`/admin/payment-methods/${id}/toggle`).then((r) => r.data),

  // Refunds
  getRefunds: () =>
    api.get<ApiResponse<RefundResponseDto[]>>('/admin/refunds').then((r) => r.data),

  approveRefund: (id: string) =>
    api.post<ApiResponse>(`/admin/refunds/${id}/approve`).then((r) => r.data),

  rejectRefund: (id: string) =>
    api.post<ApiResponse>(`/admin/refunds/${id}/reject`).then((r) => r.data),

  // Instructor Requests
  getInstructorRequests: () =>
    api.get<any[]>('/TeacherRequest/pending').then((r) => 
      r.data.map(req => ({
        id: req.id,
        userId: req.userId || '',
        userName: req.userName || 'مستخدم غير معروف',
        email: req.userEmail || '',
        status: (req.status === 0 || req.status === 'Pending') ? 'Pending' : (req.status === 1 || req.status === 'Approved') ? 'Approved' : 'Rejected',
        qualifications: 'يرجى مراجعة المرفقات',
        experience: 'مرفق ضمن المستندات',
        motivation: req.message || 'طلب انضمام جديد',
        createdAt: req.submittedAt || new Date().toISOString()
      })) as InstructorRequestDto[]
    ),

  approveInstructorRequest: (id: string) =>
    api.put<ApiResponse>(`/TeacherRequest/${id}/process`, { status: 1 }).then((r) => r.data),

  rejectInstructorRequest: (id: string, data: { reason: string }) =>
    api.put<ApiResponse>(`/TeacherRequest/${id}/process`, { status: 2, rejectionReason: data.reason }).then((r) => r.data),

  // Users
  getUsers: () =>
    api.get<ApiResponse<AdminUserDto[]>>('/admin/users').then((r) => r.data),

  toggleUserBlock: (id: string) =>
    api.put<ApiResponse>(`/admin/users/${id}/toggle-block`).then((r) => r.data),
};
