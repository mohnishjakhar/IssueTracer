import { useState } from 'react';

function IssueForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    title: '',
    owner: '',
    status: 'New',
    effort: '',
    dueDate: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
    setFormData({ title: '', owner: '', status: 'New', effort: '', dueDate: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="issue-form">
      <div className="form-grid">
        <div className="form-field">
          <label className="label" htmlFor="title">
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter your issue"
            className="input input-large"
            required
          />
        </div>

        <div className="form-field">
          <label className="label" htmlFor="owner">
            Owner
          </label>
          <input
            type="text"
            id="owner"
            name="owner"
            value={formData.owner}
            onChange={handleChange}
            placeholder="Mention owner"
            className="input input-large"
            required
          />
        </div>

        <div className="form-field">
          <label className="label" htmlFor="status">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="select input-large"
          >
            <option value="New">New</option>
            <option value="In-Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        <div className="form-field">
          <label className="label" htmlFor="effort">
            Effort 
          </label>
          <input
            type="number"
            id="effort"
            name="effort"
            value={formData.effort}
            onChange={handleChange}
            min="0"
            step="1"
            onKeyDown={(e) => {
                if (['e', 'E', '+', '-', '.'].includes(e.key)) {
                e.preventDefault();
                }
            }}
            placeholder='Days'
            className="input input-large"
            required
          />
        </div>
      </div>

      <div className="form-grid-2">
        <div className="form-field">
          <label className="label" htmlFor="dueDate">
            Due Date
          </label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="input input-large"
          />
        </div>

        <div className="form-field">
          <button type="submit" className="btn btn-primary btn-full">
            Submit
          </button>
        </div>
      </div>
    </form>
  );
}

export default IssueForm;
