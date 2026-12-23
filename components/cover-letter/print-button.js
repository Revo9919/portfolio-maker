"use client";

import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';
import React from 'react';

export default function PrintButton() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <Button onClick={handlePrint}>
      <Printer className="mr-2 h-4 w-4" />
      Print / Save as PDF
    </Button>
  );
}