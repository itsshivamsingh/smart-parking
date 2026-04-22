const BASE_URL = 'https://smart-parking-jusd.onrender.com/api';

const getAuthHeaders = () => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
        const user = JSON.parse(userStr);
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.token}`
        };
    }
    return {
        'Content-Type': 'application/json'
    };
};

export const login = async (credentials) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    return data;
};

export const registerUser = async (userData) => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    return data;
};

export const getSlots = async () => {
    const res = await fetch(`${BASE_URL}/slots`, {
        method: 'GET',
        headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch slots');
    return data;
};

export const addSlot = async (slotId) => {
    const res = await fetch(`${BASE_URL}/slots/add-slot`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ slot_id: slotId })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to add slot');
    return data;
};

export const bookSlot = async (slotId, startTime, endTime) => {
    const res = await fetch(`${BASE_URL}/bookings/book`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ slot_id: slotId, start_time: startTime, end_time: endTime })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to book slot');
    return data;
};

export const cancelBooking = async (bookingId) => {
    const res = await fetch(`${BASE_URL}/bookings/cancel`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ booking_id: bookingId })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to cancel booking');
    return data;
};

export const getMyBookings = async () => {
    const res = await fetch(`${BASE_URL}/bookings/my-bookings`, {
        method: 'GET',
        headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch bookings');
    return data;
};
