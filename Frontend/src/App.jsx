import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:8080/api";

function App() {
  const [tickets, setTickets] = useState([]);
  const [dashboard, setDashboard] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "SOFTWARE",
    priority: "MEDIUM",
    createdByName: "",
  });

  const [supportMember, setSupportMember] = useState("");

  const [commentData, setCommentData] = useState({
    content: "",
    commentedBy: "",
  });

  const [comments, setComments] = useState([]);

  // Fetch tickets and dashboard when the application loads
  useEffect(() => {
    fetchTickets();
    fetchDashboard();
  }, []);

  // GET ALL TICKETS
  const fetchTickets = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/tickets`);

      if (!response.ok) {
        throw new Error("Failed to fetch tickets");
      }

      const data = await response.json();
      setTickets(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // GET DASHBOARD STATISTICS
  const fetchDashboard = async () => {
    try {
      const response = await fetch(`${API_URL}/tickets/dashboard`);

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard");
      }

      const data = await response.json();
      setDashboard(data);
    } catch (err) {
      console.error(err);
    }
  };

  // CREATE TICKET
  const createTicket = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/tickets`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to create ticket");
      }

      setFormData({
        title: "",
        description: "",
        category: "SOFTWARE",
        priority: "MEDIUM",
        createdByName: "",
      });

      setShowForm(false);

      await fetchTickets();
      await fetchDashboard();

    } catch (err) {
      alert(err.message);
    }
  };

  // UPDATE TICKET STATUS
  const updateStatus = async (ticketId, status) => {
    try {
      const response = await fetch(
        `${API_URL}/tickets/${ticketId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      await fetchTickets();
      await fetchDashboard();

    } catch (err) {
      alert(err.message);
    }
  };

  // ASSIGN TICKET
  const assignTicket = async (ticketId) => {
    if (!supportMember.trim()) {
      alert("Enter a support member name");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/tickets/${ticketId}/assign`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            supportMemberName: supportMember,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to assign ticket");
      }

      setSupportMember("");

      await fetchTickets();
      await fetchDashboard();

    } catch (err) {
      alert(err.message);
    }
  };

  // DELETE TICKET
  const deleteTicket = async (ticketId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/tickets/${ticketId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete ticket");
      }

      await fetchTickets();
      await fetchDashboard();

    } catch (err) {
      alert(err.message);
    }
  };

  // GET COMMENTS
  const openComments = async (ticket) => {
    setSelectedTicket(ticket);
    setComments([]);

    try {
      const response = await fetch(
        `${API_URL}/tickets/${ticket.id}/comments`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch comments");
      }

      const data = await response.json();
      setComments(data);

    } catch (err) {
      alert(err.message);
    }
  };

  // ADD COMMENT
  const addComment = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${API_URL}/tickets/${selectedTicket.id}/comments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(commentData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add comment");
      }

      setCommentData({
        content: "",
        commentedBy: "",
      });

      await openComments(selectedTicket);

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">
        <div>
          <h1>Helpdesk</h1>
          <p>Ticket Management System</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Create Ticket
        </button>
      </header>

      {/* DASHBOARD */}
      <section className="dashboard">

        <div className="stat-card">
          <h3>Total Tickets</h3>
          <h2>{dashboard.totalTickets ?? 0}</h2>
        </div>

        <div className="stat-card">
          <h3>Open</h3>
          <h2>{dashboard.openTickets ?? 0}</h2>
        </div>

        <div className="stat-card">
          <h3>Assigned</h3>
          <h2>{dashboard.assignedTickets ?? 0}</h2>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <h2>{dashboard.inProgressTickets ?? 0}</h2>
        </div>

        <div className="stat-card">
          <h3>Resolved</h3>
          <h2>{dashboard.resolvedTickets ?? 0}</h2>
        </div>

        <div className="stat-card">
          <h3>Closed</h3>
          <h2>{dashboard.closedTickets ?? 0}</h2>
        </div>

      </section>

      {/* CREATE TICKET FORM */}
      {showForm && (
        <section className="form-container">
          <h2>Create New Ticket</h2>

          <form onSubmit={createTicket}>

            <input
              type="text"
              placeholder="Ticket Title"
              value={formData.title}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  title: e.target.value,
                })
              }
              required
            />

            <textarea
              placeholder="Describe your issue"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value,
                })
              }
              required
            />

            <input
              type="text"
              placeholder="Created By"
              value={formData.createdByName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  createdByName: e.target.value,
                })
              }
              required
            />

            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  category: e.target.value,
                })
              }
            >
              <option value="SOFTWARE">Software</option>
              <option value="HARDWARE">Hardware</option>
              <option value="NETWORK">Network</option>
              <option value="OTHER">Other</option>
            </select>

            <select
              value={formData.priority}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  priority: e.target.value,
                })
              }
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                Create
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>

          </form>
        </section>
      )}

      {/* TICKET LIST */}
      <section className="tickets-section">

        <h2>All Tickets</h2>

        {loading && <p>Loading tickets...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && tickets.length === 0 && (
          <p>No tickets found. Create your first ticket!</p>
        )}

        <div className="ticket-list">

          {tickets.map((ticket) => (

            <div className="ticket-card" key={ticket.id}>

              <div className="ticket-header">
                <h3>{ticket.title}</h3>

                <span className={`status ${ticket.status.toLowerCase()}`}>
                  {ticket.status.replace("_", " ")}
                </span>
              </div>

              <p className="description">
                {ticket.description}
              </p>

              <div className="ticket-details">
                <span>Ticket #{ticket.id}</span>
                <span>Category: {ticket.category}</span>
                <span>Priority: {ticket.priority}</span>
              </div>

              <div className="ticket-details">
                <span>Created by: {ticket.createdByName}</span>
                <span>
                  Assigned to: {ticket.assignedToName || "Not assigned"}
                </span>
              </div>

              {/* STATUS UPDATE */}
              <div className="ticket-actions">

                <select
                  value={ticket.status}
                  onChange={(e) =>
                    updateStatus(ticket.id, e.target.value)
                  }
                >
                  <option value="OPEN">Open</option>
                  <option value="ASSIGNED">Assigned</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="RESOLVED">Resolved</option>
                  <option value="CLOSED">Closed</option>
                  <option value="REOPENED">Reopened</option>
                </select>

                {/* ASSIGN SUPPORT MEMBER */}
                <input
                  type="text"
                  placeholder="Support member name"
                  value={supportMember}
                  onChange={(e) => setSupportMember(e.target.value)}
                />

                <button
                  className="secondary-btn"
                  onClick={() => assignTicket(ticket.id)}
                >
                  Assign
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => openComments(ticket)}
                >
                  Comments
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTicket(ticket.id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* COMMENTS SECTION */}
      {selectedTicket && (

        <section className="form-container comments-container">

          <div className="ticket-header">
            <h2>Comments - {selectedTicket.title}</h2>

            <button
              className="secondary-btn"
              onClick={() => setSelectedTicket(null)}
            >
              Close
            </button>
          </div>

          <div className="comments-list">

            {comments.length === 0 && (
              <p>No comments yet.</p>
            )}

            {comments.map((comment) => (
              <div className="comment" key={comment.id}>
                <strong>{comment.commentedBy}</strong>
                <p>{comment.content}</p>
                <small>
                  {comment.createdAt
                    ? new Date(comment.createdAt).toLocaleString()
                    : ""}
                </small>
              </div>
            ))}
          </div>

          <form onSubmit={addComment}>
            <input
              type="text"
              placeholder="Your name"
              value={commentData.commentedBy}
              onChange={(e) =>
                setCommentData({
                  ...commentData,
                  commentedBy: e.target.value,
                })
              }
              required
            />

            <textarea
              placeholder="Write a comment..."
              value={commentData.content}
              onChange={(e) =>
                setCommentData({
                  ...commentData,
                  content: e.target.value,
                })
              }
              required
            />
            <button type="submit" className="primary-btn">
              Add Comment
            </button>
          </form>
        </section>

      )}

    </div>
  );
}

export default App;