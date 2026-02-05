import React, { useEffect, useState } from 'react'

// Gallery page that lists files from a public Google Drive folder (recursively)
// Requires VITE_GOOGLE_API_KEY and optionally VITE_DRIVE_ROOT_FOLDER_ID in .env
function extractFolderId(input) {
  if (!input) return ''
  // if it's already an id
  if (/^[a-zA-Z0-9_-]{20,}$/.test(input)) return input
  // look for /folders/<id>
  const m = input.match(/folders\/([a-zA-Z0-9_-]+)/)
  if (m) return m[1]
  // look for id= query param
  const q = input.match(/[?&]id=([a-zA-Z0-9_-]+)/)
  if (q) return q[1]
  return input
}

export default function Gallery() {
  const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY
  const ROOT_FROM_ENV = import.meta.env.VITE_DRIVE_ROOT_FOLDER_ID
  const SERVER = import.meta.env.VITE_SERVER_URL || ''

  const [folders, setFolders] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [modal, setModal] = useState(null)
  const [selectedAlbum, setSelectedAlbum] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [mediaLoading, setMediaLoading] = useState(false)

  useEffect(() => {
    if (ROOT_FROM_ENV) {
      loadFromRoot(ROOT_FROM_ENV)
    } else {
      setError('Set VITE_DRIVE_ROOT_FOLDER_ID in .env to load the gallery')
    }
  }, [])

  // reset index when album changes
  useEffect(() => {
    setCurrentIndex(0)
    setModal(null)
  }, [selectedAlbum])

  // preload next image to reduce perceived load
  useEffect(() => {
    const folder = folders.find(f => f.id === selectedAlbum)
    if (!folder) return
    const next = folder.items[currentIndex + 1]
    if (next && next.type === 'image') {
      const img = new Image()
      img.src = fileViewUrl(next)
    }
  }, [currentIndex, selectedAlbum, folders])

  async function fetchFiles(folderId, pageToken = null) {
    // Use server proxy to list folder children to avoid CORS/permission issues
    const url = `${SERVER}/api/drive/listFolder?folderId=${encodeURIComponent(folderId)}`
    const res = await fetch(url)
    if (!res.ok) throw new Error('Drive list error: ' + res.status)
    const data = await res.json()
    return { files: data.files }
  }

  async function fetchFolderRecursive(folderId) {
    const items = []
    let token = null
    do {
      // eslint-disable-next-line no-await-in-loop
      const data = await fetchFiles(folderId, token)
      const files = data.files || []
      for (const f of files) {
        if (f.mimeType === 'application/vnd.google-apps.folder') {
          // placeholder for subfolder; will fetch children separately
          items.push({ type: 'folder', id: f.id, name: f.name, mimeType: f.mimeType })
        } else if (f.mimeType && f.mimeType.startsWith('image/')) {
          items.push({ type: 'image', id: f.id, name: f.name, mimeType: f.mimeType, thumbnailLink: f.thumbnailLink || null })
        } else if (f.mimeType && f.mimeType.startsWith('video/')) {
          items.push({ type: 'video', id: f.id, name: f.name, mimeType: f.mimeType, thumbnailLink: f.thumbnailLink || null })
        }
      }
      token = data.nextPageToken
    } while (token)
    return items
  }

  async function loadFromRoot(input) {
    setError(null)
    const folderId = extractFolderId(input)
    if (!folderId) return setError('No folder id provided')
    if (!API_KEY) return setError('VITE_GOOGLE_API_KEY not set in environment')

    setLoading(true)
    try {
      // First level: list direct children (folders + media)
      const rootItems = await fetchFolderRecursive(folderId)

      // For each subfolder, fetch its items
      const groups = []
      const mediaInRoot = rootItems.filter(i => i.type !== 'folder')
      if (mediaInRoot.length) {
        groups.push({ id: folderId, title: 'Root', items: mediaInRoot })
      }

      const folderEntries = rootItems.filter(i => i.type === 'folder')
      for (const fe of folderEntries) {
        // eslint-disable-next-line no-await-in-loop
        const children = await fetchFolderRecursive(fe.id)
        groups.push({ id: fe.id, title: fe.name || 'Event', items: children })
      }

      setFolders(groups)
      if (groups.length) setSelectedAlbum(groups[0].id)
    } catch (e) {
      console.error(e)
      setError(e.message || 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  function fileViewUrl(file) {
    return `${SERVER}/api/drive/media?id=${file.id}`
  }

  function fileDownloadUrl(file) {
    return `${SERVER}/api/drive/media?id=${file.id}&download=1`
  }

  return (
    <div className="py-6">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-3">Gallery</h2>

        <p className="text-sm text-amber-200/80 mb-4">Browse event albums — select an album to view thumbnails. Videos autoplay when opened.</p>

        <div className="liquid-glass rounded-xl p-4 mb-6">
          <h3 className="text-lg font-bold text-white mb-3">Albums</h3>
          <div className="flex overflow-x-auto gap-2 pb-2 md:grid md:grid-cols-4 md:gap-3 hide-scrollbar">
            {folders.map(f => (
              <button key={f.id} onClick={() => setSelectedAlbum(f.id)} className={`sub-category-btn px-4 py-3 rounded-lg text-center transition-all whitespace-nowrap flex-shrink-0 text-sm ${selectedAlbum === f.id ? 'active' : ''}`}>
                <span className="text-amber-200 font-medium">{f.title}</span>
              </button>
            ))}
          </div>
        </div>

        {loading && <div className="py-6 text-center">Loading...</div>}
        {error && <div className="text-red-400 mb-4">{error}</div>}

        <div className="space-y-8">
          {folders.filter(f => f.id === selectedAlbum).map(folder => {
            const items = folder.items || []
            const current = items[currentIndex]
            const prev = () => setCurrentIndex(i => (i <= 0 ? items.length - 1 : i - 1))
            const next = () => setCurrentIndex(i => (i >= items.length - 1 ? 0 : i + 1))

            return (
              <section key={folder.id}>
                  <h3 className="text-xl font-semibold mb-3">{folder.title}</h3>

                  {items.length === 0 ? (
                    <div className="liquid-glass p-6 rounded text-center">No media in this album.</div>
                  ) : (
                    <div>
                      <div className="relative w-full h-[60vh] sm:h-[50vh] md:h-[60vh] bg-gradient-to-br from-black/10 to-black/5 rounded-xl overflow-hidden flex items-center justify-center shadow-lg">
                      {/* Prev / Next buttons */}
                      <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full z-20">
                        ‹
                      </button>
                      <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full z-20">
                        ›
                      </button>

                      {/* Current media (only current is rendered to avoid many requests) */}
                      <div className="w-full h-full flex items-center justify-center relative">
                        {mediaLoading && (
                          <div className="absolute inset-0 flex items-center justify-center z-30 bg-black/30">
                            <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
                          </div>
                        )}

                        {current && current.type === 'image' && (
                          <img
                            src={fileViewUrl(current)}
                            alt={current.name}
                            className="max-w-full max-h-full object-contain cursor-pointer"
                            onClick={() => setModal({ type: 'image', file: current })}
                            onLoad={() => setMediaLoading(false)}
                          />
                        )}

                        {current && current.type === 'video' && (
                          <video controls autoPlay className="max-w-full max-h-full bg-black" onClick={() => setModal({ type: 'video', file: current })} onLoadedData={() => setMediaLoading(false)}>
                            <source src={fileDownloadUrl(current)} />
                            Your browser does not support the video tag.
                          </video>
                        )}
                      </div>
                    </div>

                    {/* Dots / small navigation (no thumbnails to avoid extra requests) */}
                    <div className="flex items-center justify-center gap-2 mt-3">
                      {items.map((it, idx) => (
                        <button key={it.id} onClick={() => { setMediaLoading(true); setCurrentIndex(idx) }} className={`w-2 h-2 rounded-full ${idx === currentIndex ? 'bg-amber-400' : 'bg-white/20'}`} aria-label={`Go to ${idx + 1}`} />
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )
          })}
        </div>

        {modal && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setModal(null)}>
            <div className="max-w-3xl w-full max-h-full overflow-auto" onClick={e => e.stopPropagation()}>
              <div className="bg-black/0">
                <div className="flex justify-between items-center mb-2">
                  <div className="text-white font-medium">{modal.file.name}</div>
                  <a href={fileDownloadUrl(modal.file)} className="text-amber-400 underline">Download</a>
                </div>
                {modal.type === 'image' && (
                  <img src={fileViewUrl(modal.file)} alt={modal.file.name} className="w-full h-auto rounded" />
                )}
                {modal.type === 'video' && (
                  <video controls autoPlay className="w-full h-auto rounded bg-black">
                    <source src={fileDownloadUrl(modal.file)} />
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
