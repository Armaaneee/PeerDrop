import './App.css'

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="brand">
          <span className="brand-name">PeerDrop</span>
        </div>
        <button className="cta-button">Share now</button>
      </header>

      <main className="hero">
        <div className="hero-content">
          <h1>Share files without the cloud.</h1>
          <h2>Fast, private, offline.</h2>
          <p>
            A simple, cross-platform way to move files directly between devices.
            No accounts. No storage. Just peer-to-peer.
          </p>
        </div>
        <div className="hero-media">
          <div className="media-frame">
            <div className="media-topbar">
              <span />
              <span />
              <span />
            </div>
            <div className="media-body">
              <div className="media-card">
                <div className="media-title">Room link</div>
                <div className="media-subtitle">peerdrop.app/#room=abc123</div>
                <div className="media-progress">
                  <div className="media-progress-fill" />
                </div>
              </div>
              <div className="media-card alt">
                <div className="media-title">Transfer</div>
                <div className="media-subtitle">0% • 0 MB / 1.4 GB</div>
              </div>
              <div className="media-card status">
                <div className="media-title">Connection</div>
                <div className="media-subtitle">Waiting for receiver…</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
