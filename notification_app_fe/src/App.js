import React, { useEffect, useMemo, useState } from "react";

const BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:5000/api/notifications";
const PAGE_SIZE_OPTIONS = [5, 10, 20];
const FILTER_OPTIONS = ["All", "Event", "Result", "Placement"];
const TYPE_CLASS_MAP = {
  Event: "type-event",
  Result: "type-result",
  Placement: "type-placement",
};

function App() {
  const [topN, setTopN] = useState(10);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [notificationType, setNotificationType] = useState("All");
  const [viewedIds, setViewedIds] = useState(new Set());
  const [activeTab, setActiveTab] = useState("stage2");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [priorityNotifications, setPriorityNotifications] = useState([]);

  const endpoint = useMemo(() => {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    if (notificationType !== "All") {
      params.set("notification_type", notificationType);
    }
    return `${BASE_URL}?${params.toString()}`;
  }, [page, limit, notificationType]);

  const priorityEndpoint = useMemo(
    () => `${BASE_URL}?topN=${topN}`,
    [topN]
  );

  async function loadStage2Notifications() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const payload = await response.json();
      setNotifications(payload.data || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function loadPriorityNotifications() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(priorityEndpoint);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const payload = await response.json();
      setPriorityNotifications(payload.data || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStage2Notifications();
  }, [endpoint]);

  useEffect(() => {
    if (activeTab === "stage1") {
      loadPriorityNotifications();
    }
  }, [activeTab, priorityEndpoint]);

  function markAsViewed(id) {
    setViewedIds((previous) => {
      const next = new Set(previous);
      next.add(id);
      return next;
    });
  }

  function formatTimestamp(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }
    return date.toLocaleString();
  }

  const viewedCount = notifications.reduce(
    (count, item) => (viewedIds.has(item.ID) ? count + 1 : count),
    0
  );
  const unreadCount = notifications.length - viewedCount;

  return (
    <main className="container">
      <h1>Campus Notifications</h1>
      <p className="subtext">
        Stage 1 and Stage 2 implementation with priority inbox, pagination, filters, and viewed tracking
      </p>

      <section className="tabs">
        <button
          className={activeTab === "stage2" ? "tab active" : "tab"}
          onClick={() => setActiveTab("stage2")}
        >
          Notifications Feed
        </button>
        <button
          className={activeTab === "stage1" ? "tab active" : "tab"}
          onClick={() => setActiveTab("stage1")}
        >
          Priority Inbox
        </button>
      </section>

      {activeTab === "stage2" ? (
        <>
          <section className="stats">
            <div className="stat-card">
              <p>Total on page</p>
              <h3>{notifications.length}</h3>
            </div>
            <div className="stat-card">
              <p>Unread</p>
              <h3>{unreadCount}</h3>
            </div>
            <div className="stat-card">
              <p>Viewed</p>
              <h3>{viewedCount}</h3>
            </div>
          </section>

          <section className="controls">
            <label htmlFor="type">Type</label>
            <select
              id="type"
              value={notificationType}
              onChange={(e) => {
                setNotificationType(e.target.value);
                setPage(1);
              }}
            >
              {FILTER_OPTIONS.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>

            <label htmlFor="limit">Limit</label>
            <select
              id="limit"
              value={limit}
              onChange={(e) => {
                setLimit(Number.parseInt(e.target.value, 10));
                setPage(1);
              }}
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>

            <button onClick={loadStage2Notifications} disabled={loading}>
              {loading ? "Loading..." : "Refresh"}
            </button>
          </section>
        </>
      ) : (
        <section className="controls">
          <label htmlFor="topn">Top N</label>
          <input
            id="topn"
            type="number"
            min="1"
            value={topN}
            onChange={(e) => setTopN(Number.parseInt(e.target.value || "1", 10))}
          />
          <button onClick={loadPriorityNotifications} disabled={loading}>
            {loading ? "Loading..." : "Load Priority"}
          </button>
        </section>
      )}

      {error ? <p className="error">{error}</p> : null}

      {activeTab === "stage2" ? (
        <>
          <ul className="list">
            {notifications.map((item) => {
              const isViewed = viewedIds.has(item.ID);
              return (
                <li key={item.ID} className={isViewed ? "card viewed" : "card"}>
                  <div className="card-head">
                    <span className={`type-pill ${TYPE_CLASS_MAP[item.Type] || ""}`}>{item.Type}</span>
                    <small>{formatTimestamp(item.Timestamp)}</small>
                  </div>
                  <p className="message">{item.Message}</p>
                  <div>
                    <button className="link-btn" onClick={() => markAsViewed(item.ID)}>
                      {isViewed ? "Already Viewed" : "Mark as Viewed"}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          {!loading && notifications.length === 0 ? (
            <p className="subtext">No notifications found for this filter/page.</p>
          ) : null}

          <section className="pager">
            <button
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              disabled={page === 1 || loading}
            >
              Previous
            </button>
            <span>Page {page}</span>
            <button onClick={() => setPage((value) => value + 1)} disabled={loading}>
              Next
            </button>
          </section>
        </>
      ) : (
        <>
          <ul className="list">
            {priorityNotifications.map((item) => (
              <li key={item.ID} className="card">
                <div className="card-head">
                  <span className={`type-pill ${TYPE_CLASS_MAP[item.Type] || ""}`}>{item.Type}</span>
                  <small>{formatTimestamp(item.Timestamp)}</small>
                </div>
                <p className="message">{item.Message}</p>
              </li>
            ))}
          </ul>
          {!loading && priorityNotifications.length === 0 ? (
            <p className="subtext">No priority notifications available.</p>
          ) : null}
        </>
      )}
    </main>
  );
}

export default App;
