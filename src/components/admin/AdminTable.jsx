export default function AdminTable({ columns, data, actions }) {
  return (
    <div className="overflow-x-auto bg-white p-6 rounded-xl shadow-md">
      <table className="table w-full">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.uid}>{col.name}</th>
            ))}
            {actions && <th>ACTIONS</th>}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="text-center py-6">
                No data available
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.id}>
                {columns.map((col) => (
                  <td key={col.uid}>{item[col.uid]}</td>
                ))}
                {actions && <td>{actions(item)}</td>}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
