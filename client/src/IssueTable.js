import { useState } from 'react';

function IssueTable({ issues, onUpdateIssue, onDeleteIssue, statusFilter, ownerFilter, titleFilter}) {
  const [editIssue, setEditIssue] = useState(null);
  const [deleteIssueId, setDeleteIssueId] = useState(null);

  const filteredIssues = issues.filter((issue) => {
    const matchesStatus =
      statusFilter === '' ||
      issue.status.toLowerCase() === statusFilter.toLowerCase();

    const matchesOwner =
      ownerFilter === '' ||
      issue.owner.toLowerCase().includes(ownerFilter.toLowerCase());

    const matchesTitle =
      titleFilter === '' ||
      issue.title.toLowerCase().includes(titleFilter.toLowerCase());

    return matchesStatus && matchesOwner && matchesTitle;
  });

  const handleEditClick = (issue) => {
    setEditIssue(issue);
  };

  const handleSaveClick = () => {
    onUpdateIssue(editIssue);
    setEditIssue(null);
  };

  const handleCancelClick = () => {
    setEditIssue(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditIssue({ ...editIssue, [name]: value });
  };

  const handleDeleteClick = (id) => {
    setDeleteIssueId(id);
  };

  const handleConfirmDelete = () => {
    onDeleteIssue(deleteIssueId);
    setDeleteIssueId(null);
  };

  const handleCancelDelete = () => {
    setDeleteIssueId(null);
  };

  return (
    <div className="table-wrapper">
      <div className="issues-header">
        <h2 className="issues-title">Issues List</h2>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Owner</th>
            <th>Status</th>
            <th>Creation Date</th>
            <th>Effort</th>
            <th>Due Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredIssues.map((i) => (
            <tr key={i.id}>
              {editIssue?.id === i.id ? (
                <>
                  <td>{i.id}</td>
                  <td>
                    <input
                      type="text"
                      name="title"
                      value={editIssue.title}
                      onChange={handleChange}
                      className="table-input"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      name="owner"
                      value={editIssue.owner}
                      onChange={handleChange}
                      className="table-input"
                    />
                  </td>
                  <td>
                    <select
                      name="status"
                      value={editIssue.status}
                      onChange={handleChange}
                      className="table-select"
                    >
                      <option value="New">New</option>
                      <option value="In-Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                  <td>{i.createdAt.split('T')[0]}</td>
                  <td>
                    <input
                      type="number"
                      name="effort"
                      value={editIssue.effort}
                      onChange={handleChange}
                      min="0"
                      step="1"
                      onKeyDown={(e) => {
                          if (['e', 'E', '+', '-', '.'].includes(e.key)) {
                          e.preventDefault();
                          }
                      }}
                      className="table-input"
                    />
                  </td>
                  <td>
                    <input
                      type="date"
                      name="dueDate"
                      value={editIssue.dueDate || ''}
                      onChange={handleChange}
                      className="table-input"
                    />
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        onClick={handleSaveClick}
                        className="btn btn-success btn-sm"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancelClick}
                        className="btn btn-secondary btn-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </td>
                </>
              ) : (
                <>
                  <td>{i.id}</td>
                  <td>{i.title}</td>
                  <td>{i.owner}</td>
                  <td>
                    <select
                      value={i.status}
                      onChange={(e) => {
                        const updatedIssue = { ...i, status: e.target.value };
                        onUpdateIssue(updatedIssue);
                      }}
                      className="table-select"
                    >
                      <option value="New">New</option>
                      <option value="In-Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                  <td>{i.createdAt.split('T')[0]}</td>
                  <td>{i.effort}</td>
                  <td>{i.dueDate}</td>
                  <td>
                    <div className="table-actions">
                      {deleteIssueId === i.id ? (
                        <>
                          <button
                            onClick={handleConfirmDelete}
                            className="btn btn-danger btn-sm"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={handleCancelDelete}
                            className="btn btn-secondary btn-sm"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEditClick(i)}
                            className="btn btn-primary btn-sm"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteClick(i.id)}
                            className="btn btn-danger btn-sm"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default IssueTable;
