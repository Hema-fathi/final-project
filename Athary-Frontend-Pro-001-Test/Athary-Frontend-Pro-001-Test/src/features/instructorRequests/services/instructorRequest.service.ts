import api from '@/lib/api';
import type { ApiResponse } from '@/types/api/envelope';
import type {
  SubmitInstructorRequestDto,
  InstructorRequestResponseDto,
} from '@/types/api/instructorRequest';

export const instructorRequestService = {
  submit: (data: any) => {
    let fullMessage = `المجال: ${data.qualifications}\nالخبرة: ${data.experience}\nالدافع: ${data.motivation}`;
    if (fullMessage.length > 1000) {
      fullMessage = fullMessage.substring(0, 997) + '...';
    }

    const payload = {
      message: fullMessage,
      documents: [
        {
          documentType: 4, // PortfolioLink
          urlValue: encodeURI(data.cvUrl || "https://example.com/cv.pdf")
        }
      ]
    };
    if (data.certUrl) {
      payload.documents.push({
        documentType: 4,
        urlValue: encodeURI(data.certUrl)
      });
    }

    return api
      .post<any>('/TeacherRequest', payload)
      .then((r) => r.data);
  },

  getStatus: () =>
    api
      .get<InstructorRequestResponseDto[]>('/TeacherRequest/my-requests')
      .then((r) => r.data?.[0] || null),
};
