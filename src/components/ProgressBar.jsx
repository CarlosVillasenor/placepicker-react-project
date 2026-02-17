// The ProgressBar component is responsible for rendering a progress bar that visually represents
// the remaining time for a certain action, such as confirming the deletion of a place. It uses the
// useState hook to manage the remaining time and the useEffect hook to set up an interval that 
// updates the remaining time every 100 milliseconds.

import { useEffect, useState } from 'react';

export default function ProgressBar({timer}) {
  const [remainingTime, setRemainingTime] = useState(timer);

  useEffect(() => {
    // Set an interval to update the remaining time every 100 milliseconds
    const remainingTimeInterval = setInterval(() => {
      console.log('[PROGRESS_BAR]: INTERVAL');
      setRemainingTime((prevTime) => prevTime - 100);
    }, 100);

    // Cleanup function to clear the interval when the component unmounts
    return () => {
      clearInterval(remainingTimeInterval);
    };
  }, []);

  return <progress value={remainingTime} max={timer} />;
}
