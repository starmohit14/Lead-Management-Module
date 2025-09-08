function LeadList({ leads }) {
  if (leads.length === 0) {
    return <p className="text-gray-500">No leads added yet.</p>;
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow-md w-full max-w-md">
      <h2 className="text-lg font-semibold mb-3">Lead List</h2>
      <ul className="divide-y divide-gray-200">
        {leads.map((lead, index) => (
          <li key={index} className="py-2">
            <p className="font-medium">{lead.name}</p>
            <p className="text-sm text-gray-600">{lead.email}</p>
            <p className="text-sm text-gray-600">{lead.phone}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LeadList;
