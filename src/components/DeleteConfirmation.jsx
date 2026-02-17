// The DeleteConfirmation component is responsible for rendering a confirmation dialog when the user
// attempts to delete a place. It includes a timer that automatically confirms the deletion after x
// seconds if the user does not respond.

import { useEffect } from 'react';
import ProgressBar from './ProgressBar';

const TIMER = 5000; // 5 seconds in milliseconds

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  useEffect(() => {
    console.log('[DELETE_CONFIRMATION]: MOUNTED, TIMER STARTED');
    // Set a timer to automatically confirm the deletion after 3 seconds
    const timer = setTimeout(() => {
      onConfirm();
    }, TIMER);

    // Cleanup function to clear the timer if the component unmounts before the timer completes
    return () => {
      console.log('[DELETE_CONFIRMATION]: UNMOUNTED, TIMER CLEARED');
      clearTimeout(timer);
    };
  }, [onConfirm]);

  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div id="confirmation-actions">
        <button onClick={onCancel} className="button-text">
          No
        </button>
        <button onClick={onConfirm} className="button">
          Yes
        </button>
      </div>
      <ProgressBar timer={TIMER} />
    </div>
  );
}
