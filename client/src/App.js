import axios from 'axios';
import { useEffect, useState } from 'react';
import IssueForm from './IssueForm';
import IssueTable from './IssueTable';
import './index.css';

function App() {
  const [issues, setIssues] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [ownerFilter, setOwnerFilter] = useState('');
  const [titleFilter, setTitleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');


  useEffect(() => {
    axios
      .get('http://localhost:5000/issues')
      .then((response) => setIssues(response.data))
      .catch((error) => console.log('Error fetching issues :', error));
  }, []);

  const toggleForm = () => {
    setShowForm((prev) => !prev);
  };

  const addIssue = (newIssue) => {
    axios
      .post('http://localhost:5000/issues', newIssue)
      .then((response) => {
        setIssues([...issues, response.data]);
        setShowForm(false); 
      })
      .catch((error) => console.log('Error adding issues :', error));
  };

  const deleteIssue = (id) => {
    axios
      .delete(`http://localhost:5000/issues/${id}`)
      .then(() => {
        setIssues((prevIssues) =>
          prevIssues.filter((issue) => issue.id !== id)
        );
      })
      .catch((error) => console.log('Error deleting issue:', error));
  };

  const onUpdateIssue = (updatedIssue) => {
    axios
      .put(`http://localhost:5000/issues/${updatedIssue.id}`, updatedIssue)
      .then(() => {
        setIssues((prevIssues) =>
          prevIssues.map((issue) =>
            issue.id === updatedIssue.id ? { ...issue, ...updatedIssue } : issue
          )
        );
      })
      .catch((error) => console.log('Error updating issue:', error));
  };

  return (
    <div className="app">
      <div className="app-header">
        <h1 className="app-title">Issue Tracker</h1>
        <p className="app-subtitle">
          Help you to Manage and track your project issues more efficiently
        </p>
      </div>

      <div className="app-card">
        <div className="app-topbar">
          <button onClick={toggleForm} className="btn btn-primary">
            {showForm ? 'Close Form' : 'Add Issue'}
          </button>
          <div className="filter-panel">
            <button
              className="btn btn-primary"
              onClick={() => setShowFilters(prev => !prev)}
            >
              Filter
            </button>

            {showFilters && (
              <div className="filter-fields">
                <div className="filter-field">
                  <label className="label" htmlFor="ownerFilter">
                    Filter by owner name
                  </label>
                  <input
                    id="ownerFilter"
                    type="text"
                    className="input"
                    placeholder="Enter owner name"
                    value={ownerFilter}
                    onChange={(e) => setOwnerFilter(e.target.value)}
                  />
                </div>

                <div className="filter-field">
                  <label className="label" htmlFor="titleFilter">
                    Filter by title
                  </label>
                  <input
                    id="titleFilter"
                    type="text"
                    className="input"
                    placeholder="Enter title"
                    value={titleFilter}
                    onChange={(e) => setTitleFilter(e.target.value)}
                  />
                </div>

                <div className="filter-field">
                  <label className="label" htmlFor="statusFilter">
                    Status
                  </label>
                  <select
                    id="statusFilter"
                    className="select"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="">All</option>
                    <option value="New">New</option>
                    <option value="In-Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>


        {showForm && (
          <div className="form-wrapper">
            <div className="form-header">
              <h3 className="form-title">Create New Issue</h3>
              <p className="form-subtitle">
                Enter the details of the issue 
              </p>
            </div>
            <IssueForm onSubmit={addIssue} />
          </div>
        )}

        {issues.length === 0 ? (
          <div className="empty-state">
            <h3 className="empty-title">No issues found !!</h3>
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary"
            >
              Create First Issue
            </button>
          </div>
        ) : (
          <IssueTable
            issues={issues}
            onUpdateIssue={onUpdateIssue}
            onDeleteIssue={deleteIssue}
            statusFilter={statusFilter}
            ownerFilter={ownerFilter}
            titleFilter={titleFilter}
          />
        )}
      </div>
      <div className="app-footer">
        <p className="app-subtitle">
          @ app for issues mangement in project 
        </p>
      </div>
    </div>
  );
}

export default App;
