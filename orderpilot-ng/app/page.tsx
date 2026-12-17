 "use client";

import { useMemo, useState } from "react";

type Order = {
  id: string;
  customer: string;
  item: string;
  date: string;
  amount: number;
  status: "Paid" | "Pending" | "Processing" | "Shipped";
};

const initialOrders: Order[] = [
  { id: "OP-1048", customer: "Adaeze Okafor", item: "Everyday Tote Bag", date: "Today, 9:42 AM", amount: 28500, status: "Paid" },
  { id: "OP-1047", customer: "Daniel James", item: "Classic Sneakers", date: "Today, 8:16 AM", amount: 42000, status: "Processing" },
  { id: "OP-1046", customer: "Mariam Bello", item: "Skincare Bundle", date: "Yesterday", amount: 18750, status: "Pending" },
  { id: "OP-1045", customer: "Tobi Adeyemi", item: "Office Shirt", date: "Yesterday", amount: 22000, status: "Shipped" },
  { id: "OP-1044", customer: "Grace Nwosu", item: "Gift Box", date: "Dec 15, 2026", amount: 35000, status: "Paid" }
];

const money = (n: number) => "₦" + n.toLocaleString("en-NG");

export default function Home() {
  const [section, setSection] = useState("Overview");
  const [orders, setOrders] = useState(initialOrders);
  const [query, setQuery] = useState("");
  const [showNewOrder, setShowNewOrder] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredOrders = useMemo(
    () => orders.filter(o => `${o.id} ${o.customer} ${o.item} ${o.status}`.toLowerCase().includes(query.toLowerCase())),
    [orders, query]
  );

  function addDemoOrder() {
    const next = 1049 + orders.length - initialOrders.length;
    setOrders([{ id: `OP-${next}`, customer: "New customer", item: "New order", date: "Just now", amount: 15000, status: "Pending" }, ...orders]);
    setShowNewOrder(false);
    setNotice("Demo order added. Connect a database to save real orders.");
    window.setTimeout(() => setNotice(""), 3500);
  }

  const nav = [
    { label: "WORKSPACE", items: ["Overview", "Orders", "Products", "Customers"] },
    { label: "INSIGHTS", items: ["Analytics", "Reports"] },
    { label: "SETTINGS", items: ["Store settings", "Help centre"] }
  ];

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">O</div>
          <div><strong>ORDERPILOT</strong><span>NG BUSINESS OS</span></div>
        </div>
        <div className="workspace-switch">
          <div className="store-avatar">S</div>
          <div className="workspace-copy"><strong>Sample Store</strong><span>Free workspace</span></div>
          <span className="chevron">⌄</span>
        </div>
        <nav>
          {nav.map(group => (
            <div className="nav-group" key={group.label}>
              <p className="nav-label">{group.label}</p>
              {group.items.map((item, i) => (
                <button key={item} className={`nav-item ${section === item ? "active" : ""}`} onClick={() => setSection(item)}>
                  <span className="nav-icon">{iconFor(item)}</span>{item}
                  {item === "Orders" && <span className="nav-count">{orders.length}</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="spark">✦</div>
            <strong>Grow without the chaos.</strong>
            <p>Unlock more tools as your business grows.</p>
            <button onClick={() => setNotice("Plans and billing will be available soon.")}>Explore plans <span>↗</span></button>
          </div>
          <div className="profile-row">
            <div className="profile-avatar">G</div>
            <div><strong>GHOUST Admin</strong><span>Owner account</span></div>
            <span className="more">•••</span>
          </div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><b>/</b><strong>{section}</strong></div>
          <div className="top-actions">
            <div className="status-pill"><i /> All systems operational</div>
            <button className="icon-button" aria-label="Notifications" onClick={() => setNotice("You're all caught up.")}>♧<span className="notification-dot" /></button>
            <div className="top-avatar">G</div>
          </div>
        </header>

        <div className="content">
          {section === "Overview" ? (
            <>
              <div className="page-heading">
                <div><p className="eyebrow">WEDNESDAY, DECEMBER 17, 2026</p><h1>Good morning, GHOUST <span>✳</span></h1><p className="subheading">Here&apos;s what&apos;s happening with your business today.</p></div>
                <button className="primary-button" onClick={() => setShowNewOrder(true)}><span>＋</span> Create order</button>
              </div>
              <div className="demo-banner"><span className="banner-icon">✦</span><div><strong>You&apos;re exploring the demo workspace</strong><p>This dashboard uses sample data. Connect your account to start managing real business activity.</p></div><button onClick={() => setNotice("Account setup is coming in the next build.")}>Set up workspace <span>→</span></button></div>
              <div className="section-title-row"><div><h2>Business overview</h2><p>Your performance at a glance</p></div><button className="date-filter" onClick={() => setNotice("Date range selector will be connected to analytics.")}>Last 30 days <span>⌄</span></button></div>
              <div className="metrics-grid">
                <Metric label="Total revenue" value="₦845,200" change="+12.8%" note="vs. previous 30 days" icon="↗" />
                <Metric label="Total orders" value="128" change="+8.2%" note="vs. previous 30 days" icon="▤" />
                <Metric label="Average order value" value="₦6,603" change="+4.6%" note="vs. previous 30 days" icon="◈" />
                <Metric label="Pending orders" value="12" change="Needs attention" note="Orders to process" icon="◷" warning />
              </div>
              <div className="dashboard-grid">
                <div className="panel-card revenue-card">
                  <div className="card-heading"><div><h3>Revenue trend</h3><p>Sales performance over the last 7 days</p></div><button className="more-button" onClick={() => setSection("Analytics")}>View analytics ↗</button></div>
                  <div className="chart-summary"><strong>₦245,800</strong><span className="positive">↑ 12.8%</span><small>compared to last week</small></div>
                  <div className="chart">
                    <div className="y-labels"><span>₦80k</span><span>₦60k</span><span>₦40k</span><span>₦20k</span><span>₦0</span></div>
                    <div className="chart-area">
                      <div className="grid-lines"><i/><i/><i/><i/><i/></div>
                      <svg viewBox="0 0 650 190" preserveAspectRatio="none" role="img" aria-label="Illustrative weekly revenue line chart">
                        <defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#20c982" stopOpacity=".24"/><stop offset="100%" stopColor="#20c982" stopOpacity="0"/></linearGradient></defs>
                        <path d="M0 148 C40 140 55 120 95 128 S155 110 190 118 S250 72 285 91 S340 112 380 78 S440 85 475 62 S530 70 565 35 S620 48 650 18 L650 190 L0 190 Z" fill="url(#areaFill)"/>
                        <path d="M0 148 C40 140 55 120 95 128 S155 110 190 118 S250 72 285 91 S340 112 380 78 S440 85 475 62 S530 70 565 35 S620 48 650 18" fill="none" stroke="#25d995" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
                        <circle cx="650" cy="18" r="5" fill="#25d995" stroke="#0e1714" strokeWidth="3"/>
                      </svg>
                      <div className="x-labels"><span>Dec 11</span><span>Dec 12</span><span>Dec 13</span><span>Dec 14</span><span>Dec 15</span><span>Dec 16</span><span>Dec 17</span></div>
                    </div>
                  </div>
                </div>
                <div className="panel-card channel-card">
                  <div className="card-heading"><div><h3>Order channels</h3><p>Where your orders come from</p></div><button className="dots-button" onClick={() => setNotice("Channel breakdown is sample data.")}>•••</button></div>
                  <div className="donut-wrap"><div className="donut"><div><strong>128</strong><span>Total orders</span></div></div></div>
                  <div className="legend">
                    <div><i className="legend-dot green" /><span>WhatsApp</span><strong>54%</strong></div>
                    <div><i className="legend-dot purple" /><span>Instagram</span><strong>31%</strong></div>
                    <div><i className="legend-dot grey" /><span>Storefront</span><strong>15%</strong></div>
                  </div>
                </div>
              </div>
              <div className="panel-card orders-card">
                <div className="card-heading"><div><h3>Recent orders</h3><p>Keep track of your latest customer orders</p></div><button className="more-button" onClick={() => setSection("Orders")}>View all orders <span>→</span></button></div>
                <OrderTable orders={orders.slice(0, 4)} />
              </div>
            </>
          ) : section === "Orders" ? (
            <>
              <div className="page-heading"><div><p className="eyebrow">WORKSPACE / SALES</p><h1>Orders</h1><p className="subheading">Manage and track every customer order in one place.</p></div><button className="primary-button" onClick={() => setShowNewOrder(true)}>＋ Create order</button></div>
              <div className="panel-card orders-card full-orders">
                <div className="orders-toolbar"><div><h3>All orders <span className="soft-count">{orders.length}</span></h3><p>Your latest customer transactions</p></div><input className="search-input" placeholder="Search orders..." value={query} onChange={e => setQuery(e.target.value)} /></div>
                <OrderTable orders={filteredOrders} />
              </div>
            </>
          ) : (
            <div className="coming-soon panel-card">
              <div className="coming-icon">✳</div><p className="eyebrow">ORDERPILOT WORKSPACE</p><h1>{section}</h1><p>This module is part of the product roadmap. We&apos;re building it next.</p><button className="primary-button" onClick={() => setSection("Overview")}>Back to overview</button>
            </div>
          )}
          <footer className="footer"><span>© 2026 ORDERPILOT NG</span><span>Built for the people building businesses. <b>✳</b></span></footer>
        </div>
      </section>

      {showNewOrder && <div className="modal-backdrop" onClick={() => setShowNewOrder(false)}><div className="modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setShowNewOrder(false)}>×</button><div className="modal-icon">＋</div><h2>Create a demo order</h2><p>This adds a sample order to the current browser session. Real order creation will be connected to the database in the next stage.</p><div className="modal-field"><label>Customer</label><input value="New customer" readOnly /></div><div className="modal-field"><label>Order value</label><input value="₦15,000" readOnly /></div><button className="primary-button modal-submit" onClick={addDemoOrder}>Add demo order</button></div></div>}
      {notice && <div className="toast"><span>✳</span>{notice}<button onClick={() => setNotice("")}>×</button></div>}
    </main>
  );
}

function iconFor(item: string) {
  const icons: Record<string, string> = { Overview: "⌂", Orders: "▤", Products: "▦", Customers: "♙", Analytics: "▥", Reports: "▧", "Store settings": "⚙", "Help centre": "?" };
  return icons[item] || "·";
}

function Metric({ label, value, change, note, icon, warning = false }: { label: string; value: string; change: string; note: string; icon: string; warning?: boolean }) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span><div className="metric-icon">{icon}</div></div><div className="metric-value">{value}</div><div className="metric-foot"><span className={warning ? "warning-text" : "positive"}>{!warning && "↗ "}{change}</span><span>{note}</span></div></div>;
}

function OrderTable({ orders }: { orders: Order[] }) {
  if (!orders.length) return <div className="empty-state">No orders match your search.</div>;
  return <div className="table-scroll"><table><thead><tr><th>ORDER ID</th><th>CUSTOMER</th><th>ITEM</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th></tr></thead><tbody>{orders.map(o => <tr key={o.id}><td className="order-id">{o.id}</td><td className="customer-cell"><span className="customer-avatar">{o.customer.split(" ").map(x => x[0]).slice(0,2).join("")}</span>{o.customer}</td><td>{o.item}</td><td className="muted-cell">{o.date}</td><td className="amount-cell">{money(o.amount)}</td><td><span className={`status status-${o.status.toLowerCase()}`}><i />{o.status}</span></td></tr>)}</tbody></table></div>;
}
