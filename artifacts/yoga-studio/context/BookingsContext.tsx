import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "@yoga_bookings";

type BookingsContextType = {
  bookedIds: string[];
  isBooked: (id: string) => boolean;
  bookClass: (id: string) => Promise<void>;
  cancelBooking: (id: string) => Promise<void>;
};

const BookingsContext = createContext<BookingsContextType | null>(null);

export function BookingsProvider({ children }: { children: React.ReactNode }) {
  const [bookedIds, setBookedIds] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((val) => {
      if (val) setBookedIds(JSON.parse(val));
    });
  }, []);

  const persist = useCallback(async (ids: string[]) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }, []);

  const bookClass = useCallback(
    async (id: string) => {
      setBookedIds((prev) => {
        const next = prev.includes(id) ? prev : [...prev, id];
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const cancelBooking = useCallback(
    async (id: string) => {
      setBookedIds((prev) => {
        const next = prev.filter((bid) => bid !== id);
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const isBooked = useCallback((id: string) => bookedIds.includes(id), [bookedIds]);

  return (
    <BookingsContext.Provider value={{ bookedIds, isBooked, bookClass, cancelBooking }}>
      {children}
    </BookingsContext.Provider>
  );
}

export function useBookings(): BookingsContextType {
  const ctx = useContext(BookingsContext);
  if (!ctx) throw new Error("useBookings must be used within BookingsProvider");
  return ctx;
}
