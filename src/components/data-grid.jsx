export function DataGrid({ caption = '', fields = [], data = [] }) {

  // Ensure fields and data are arrays
  const safeFields = Array.isArray(fields) ? fields : [];
  const safeData = Array.isArray(data) ? data : [];

  return (
    <table className="table table-hover caption-top">
      <caption>{caption}</caption>

      <thead>
        <tr>
          {safeFields.map(field =>
            <th key={field}>
              {field}
              <div className="dropdown d-inline">
                <button data-bs-toggle="dropdown" className="bi bi-three-dots-vertical btn"></button>
                <ul className="dropdown-menu">
                  <li className="dropdown-item"><span className="dropdown-item-text"><span className="bi bi-sort-alpha-down"></span> Sort Ascending</span></li>
                  <li className="dropdown-item"><span className="dropdown-item-text"><span className="bi bi-sort-alpha-up"></span> Sort Descending</span></li>
                  <li className="dropdown-item"><span className="dropdown-item-text"><span className="bi bi-flask"></span> Filter</span></li>
                </ul>
              </div>
            </th>
          )}
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {safeData.length === 0 ? (
          <tr>
            <td colSpan={safeFields.length + 1} className="text-center">
              No data available
            </td>
          </tr>
        ) : (
          safeData.map((item, idx) =>
            <tr key={item.id ?? idx}>
              {safeFields.map(field =>
                <td key={field}>{(item && item[field]) ?? ''}</td>
              )}
              <td>
                <button className="btn btn-warning bi bi-pen-fill" aria-label="edit"></button>
                <button className="btn btn-danger bi bi-trash mx-2" aria-label="delete"></button>
              </td>
            </tr>
          )
        )}
      </tbody>
    </table>
  );
}
