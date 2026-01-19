import { apiFetch } from "./api";

export const getBookings = () => {
  return apiFetch("/api/bookings");
};

export const getBookingById = (id) => {
  return apiFetch(`/api/bookings/${id}`);
};

export const createBooking = (payload) => {
  return apiFetch("/api/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

export const getBookingByNim = (nim) => {
  return apiFetch(`/api/bookings/user/${nim}`);
};
