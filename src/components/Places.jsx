
// The Places component is responsible for rendering a list of places based on the provided props.
// It displays a title, a fallback text if there are no places to show, and a list of place items
// if there are places available. Each place item includes an image and a title, and when clicked,
// it triggers the onSelectPlace function with the place's ID.

export default function Places({ title, places, fallbackText, onSelectPlace }) {
  return (
    <section className="places-category">
      <h2>{title}</h2>
      {places.length === 0 && <p className='fallback-text'>{fallbackText}</p>}
      {places.length > 0 && (
        <ul className="places">
          {places.map((place) => (
            <li key={place.id} className="place-item">
              <button onClick={() => onSelectPlace(place.id)}>
                <img src={place.image.src} alt={place.image.alt} />
                <h3>{place.title}</h3>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
