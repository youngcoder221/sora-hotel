"use client";

import React, { createContext, useContext, useState } from "react";
import { SUITES } from "@/data/suites";

interface BookingContextType {
  isOpen: boolean;
  selectedSuiteId: string;
  openBooking: (suiteId?: string) => void;
  closeBooking: () => void;
  setSelectedSuiteId: (id: string) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSuiteId, setSelectedSuiteId] = useState<string>(SUITES[0].id);

  const openBooking = (suiteId?: string) => {
    if (suiteId) {
      setSelectedSuiteId(suiteId);
    }
    setIsOpen(true);
  };

  const closeBooking = () => setIsOpen(false);

  return (
    <BookingContext.Provider
      value={{
        isOpen,
        selectedSuiteId,
        openBooking,
        closeBooking,
        setSelectedSuiteId,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error(
      "useBooking doit être utilisé à l'intérieur de BookingProvider"
    );
  }
  return context;
}