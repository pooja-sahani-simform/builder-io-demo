import LibraryIcon from "../common/LibraryIcon";

export default function TeamLibrary() {
  return (
    <section className="team-library-section">
      <div className="team-library-content">
        <h2 className="team-library-heading">Using your Team Library</h2>

        <p className="team-library-description">
          To use styles and components from Team Libraries, click on{" "}
          <span className="team-library-icon-wrapper" aria-label="library icon">
            <LibraryIcon className="team-library-inline-icon" />
          </span>{" "}
          in the Assets panel in any of your files. Toggle on the ones you want
          to use in your design.
        </p>

        <div className="team-library-preview">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/4d1bc6666d821eae0976fc5e475f672a09b7ce3b?width=1242"
            alt="Team Libraries panel showing Acme Team Library with 3 components and 10 styles, and iOS 14 with 12 components"
            className="team-library-image"
          />
        </div>
      </div>
    </section>
  );
}
