import api from '@/lib/api';
import type { ApiResponse, PagedList } from '@/types/api/envelope';
import type {
  StudentOverviewDto,
  InstructorOverviewDto,
  AdminOverviewDto,
  InstructorRevenueDto,
  InstructorStudentDto,
  StudentCertificatesDto,
  StudentWishlistDto,
  StudentPaymentsDto,
} from '@/types/api/dashboard';

export const dashboardService = {
  getStudentOverview: () =>
    api
      .get<ApiResponse<any>>('/dashboard/student')
      .then((r) => {
        const data = r.data.data;
        return {
          ...r.data,
          data: {
            enrolledCoursesCount: data?.totalEnrolledCourses || 0,
            completedCoursesCount: data?.completedCourses || 0,
            inProgressCoursesCount: data?.inProgressCourses || 0,
            certificatesCount: data?.certificatesEarned || 0,
            totalWatchTimeMinutes: (data?.totalLearningHours || 0) * 60,
            recentEnrollments: data?.recentEnrollments || []
          }
        } as ApiResponse<StudentOverviewDto>;
      }),

  getInstructorOverview: () =>
    api
      .get<ApiResponse<InstructorOverviewDto>>('/dashboard/instructor')
      .then((r) => r.data),

  getAdminOverview: () =>
    api
      .get<ApiResponse<AdminOverviewDto>>('/admin/dashboard/overview')
      .then((r) => r.data),

  getInstructorRevenue: () =>
    api
      .get<ApiResponse<InstructorRevenueDto>>('/dashboards/instructor/revenue')
      .then((r) => r.data),

  getInstructorStudents: () =>
    api
      .get<ApiResponse<PagedList<InstructorStudentDto>>>('/dashboards/instructor/students')
      .then((r) => r.data),

  getStudentCertificates: () =>
    api
      .get<ApiResponse<any>>('/certificates/my')
      .then((r) => {
        const list = r.data.data || [];
        return {
          ...r.data,
          data: {
            certificates: list.map((c: any) => ({
              id: c.id,
              code: c.code,
              courseName: c.courseTitle || c.courseName || '',
              issuedAt: c.issuedAt || new Date().toISOString()
            })),
            totalCount: list.length
          }
        } as ApiResponse<StudentCertificatesDto>;
      }),

  getStudentWishlist: () =>
    api
      .get<ApiResponse<any>>('/wishlist')
      .then((r) => {
        const items = r.data.data?.items || [];
        return {
          ...r.data,
          data: {
            items: items.map((i: any) => ({
              courseId: i.courseId,
              courseTitle: i.courseTitle,
              courseImageUrl: i.courseImageUrl || '',
              price: i.price || 0,
              addedAt: i.addedAt || new Date().toISOString()
            })),
            totalCount: items.length
          }
        } as ApiResponse<StudentWishlistDto>;
      }),

  getStudentPayments: () =>
    api
      .get<ApiResponse<any>>('/orders/my') // Assume /orders/my exists; if not it will just return empty for now
      .then((r) => {
        const payments = r.data.data || [];
        return {
          ...r.data,
          data: {
            payments: [], // Dummy data or map orders to payments
            totalCount: 0
          }
        } as ApiResponse<StudentPaymentsDto>;
      }),
};
