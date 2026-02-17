import { useRef, useState, useEffect, useCallback } from 'react';
import { AVAILABLE_PLACES } from './data.js';
import { sortPlacesByDistance } from '../src/loc.js';
import logoImg from './assets/logo.png';
import Places from './components/Places.jsx';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';

const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
const storedPlaces = storedIds.map((id) =>
  AVAILABLE_PLACES.find((place) => place.id === id)
);

function App() {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const selectedPlace = useRef();
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [pickedPlaces, setPickedPlaces] = useState(storedPlaces);

  // The useEffect hook is used to get the user's current location and sort the available places 
  // by distance from that location when the component mounts. The sorted places are then stored
  // in the availablePlaces state.
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const sortedPlaces = sortPlacesByDistance(
        AVAILABLE_PLACES,
        position.coords.latitude,
        position.coords.longitude
      );

      setAvailablePlaces(sortedPlaces);
    });
  }, []);

  // The handleStartRemovePlace function is responsible for opening the modal and setting the
  // selected place's ID when the user initiates the deletion of a place.
  function handleStartRemovePlace(id) {
    setModalIsOpen(true);
    selectedPlace.current = id;
  }

  // The handleStopRemovePlace function is responsible for closing the modal when the user cancels
  // the deletion of a place.
  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  // The handleSelectPlace function is responsible for adding a place to the pickedPlaces state
  // and updating localStorage with the selected place's ID.
  function handleSelectPlace(id) {
    setPickedPlaces((prevPickedPlaces) => {
      if (prevPickedPlaces.some((place) => place.id === id)) {
        return prevPickedPlaces;
      }
      const place = AVAILABLE_PLACES.find((place) => place.id === id);
      return [place, ...prevPickedPlaces];
    });

    // Fetch store ids
    const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
    // Avoid adding duplicate IDs
    if (!storedIds.includes(id)) {
      // Add the new ID to the stored IDs and update localStorage
      localStorage.setItem('selectedPlaces', JSON.stringify([...storedIds, id]));
    }
  }

  // useCallback is used to memoize the handleRemovePlace function, so that it is not recreated
  // on every render. This is important because the function is passed as a prop to the useEffect
  // hook in the DeleteConfirmation component, and we want to avoid unnecessary re-renders of that 
  // component.
  const handleRemovePlace = useCallback(function handleRemovePlace() {
    // Remove the selected place from the pickedPlaces state
    setPickedPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current)
    );

    // Fetch store ids
    const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];

    // Remove the selected place ID from the stored IDs and update localStorage
    localStorage.setItem(
      'selectedPlaces',
      JSON.stringify(storedIds.filter((id) => id !== selectedPlace.current))
    );

    setModalIsOpen(false);
  }, []);

  return (
    <>
      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        <Places
          title="I'd like to visit ..."
          fallbackText={'Select the places you would like to visit below.'}
          places={pickedPlaces}
          onSelectPlace={handleStartRemovePlace}
        />
        <Places
          title="Available Places"
          places={availablePlaces}
          fallbackText="Sorting places by distance from your current location..."
          onSelectPlace={handleSelectPlace}
        />
      </main>
    </>
  );
}

export default App;
