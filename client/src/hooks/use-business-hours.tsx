import { useState, useEffect } from "react";

export function useBusinessHours() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date();
      const anaheimTime = new Date(now.toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));
      const currentHour = anaheimTime.getHours();
      
      // Business hours: 11 AM - 8 PM (20:00), Monday-Sunday
      const businessIsOpen = currentHour >= 11 && currentHour < 20;
      
      setIsOpen(businessIsOpen);
      setCurrentTime(anaheimTime);
    };

    // Update immediately
    updateStatus();
    
    // Update every minute
    const interval = setInterval(updateStatus, 60000);
    
    return () => clearInterval(interval);
  }, []);

  return { isOpen, currentTime };
}
