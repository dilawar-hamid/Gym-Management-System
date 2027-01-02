import './AppPageSkeleton.css';

function AppPageSkeleton() {
  return (
    <div
      className="app-page-skeleton"
      role="status"
      aria-label="Loading page"
    >

      <span className="skeleton-accessible-text">
        Loading page content...
      </span>

      <div className="skeleton-heading-group">

        <div className="skeleton-line skeleton-eyebrow" />

        <div className="skeleton-line skeleton-heading" />

        <div className="skeleton-line skeleton-description" />

      </div>


      <div className="skeleton-stat-grid">

        <div className="skeleton-stat-card">
          <div className="skeleton-line skeleton-label" />
          <div className="skeleton-line skeleton-number" />
          <div className="skeleton-line skeleton-caption" />
        </div>

        <div className="skeleton-stat-card">
          <div className="skeleton-line skeleton-label" />
          <div className="skeleton-line skeleton-number" />
          <div className="skeleton-line skeleton-caption" />
        </div>

        <div className="skeleton-stat-card">
          <div className="skeleton-line skeleton-label" />
          <div className="skeleton-line skeleton-number" />
          <div className="skeleton-line skeleton-caption" />
        </div>

      </div>


      <div className="skeleton-content-card">

        <div className="skeleton-line skeleton-section-title" />

        <div className="skeleton-line skeleton-toolbar" />

        <div className="skeleton-table">

          {Array.from({ length: 5 }, (_, index) => (
            <div className="skeleton-table-row" key={index}>
              <div className="skeleton-line skeleton-row-name" />
              <div className="skeleton-line skeleton-row-detail" />
              <div className="skeleton-line skeleton-row-status" />
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default AppPageSkeleton;