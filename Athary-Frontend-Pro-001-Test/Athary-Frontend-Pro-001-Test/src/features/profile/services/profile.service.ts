import api from '@/lib/api';
import type { ApiResponse } from '@/types/api/envelope';
import type {
  ProfileDto,
  PublicProfileDto,
  PhoneDto,
  AddressDto,
  UpdateProfileRequest,
  CreatePhoneRequest,
  CreateAddressRequest,
} from '@/types/api/profile';

export const profileService = {
  getProfile: () =>
    api.get<ProfileDto>('/profile/me').then((r) => r.data),

  updateProfile: (data: UpdateProfileRequest) =>
    api.put<ProfileDto>('/profile', data).then((r) => r.data),

  addPhone: (data: CreatePhoneRequest) =>
    api.post<PhoneDto>('/profile/phones', data).then((r) => r.data),

  setDefaultPhone: (phoneId: string) =>
    api.put<void>(`/profile/phones/${phoneId}/default`).then((r) => r.data),

  deletePhone: (phoneId: string) =>
    api.delete<void>(`/profile/phones/${phoneId}`).then((r) => r.data),

  addAddress: (data: CreateAddressRequest) =>
    api
      .post<AddressDto>('/profile/addresses', data)
      .then((r) => r.data),

  setDefaultAddress: (addressId: string) =>
    api
      .put<void>(`/profile/addresses/${addressId}/default`)
      .then((r) => r.data),

  deleteAddress: (addressId: string) =>
    api
      .delete<void>(`/profile/addresses/${addressId}`)
      .then((r) => r.data),

  getPublicProfile: (slug: string) =>
    api
      .get<PublicProfileDto>(`/profile/${slug}`)
      .then((r) => r.data),

  getPublicProfileById: (id: string) =>
    api
      .get<PublicProfileDto>(`/profile/${id}`)
      .then((r) => r.data),
};
