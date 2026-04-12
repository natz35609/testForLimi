// 本地測試用 mock 資料
// 使用方式：在瀏覽器開啟時，mock-songs.json 會透過 fetch 載入
// 或在 console 手動注入：
//   app = Alpine.$data(document.querySelector('[x-data]'))
//   app.tagMap = window.__MOCK_TAGS__
//   app.rows = window.__MOCK_SONGS__
//   app.applyFilters(true)

window.__MOCK_TAGS__ = {
  '熟':         '#f0c060',
  '不熟':       '#9bd0ff',
  '吉他可點':   '#d8a0ff',
  '台語':       '#a0d8ff',
  '可點機掰版': '#a8f0c8'
};

// 從 mock-songs.json 載入（fetch 方式，需在 HTTP server 下執行）
fetch('./test/mock-songs.json')
  .then(r => r.json())
  .then(data => { window.__MOCK_SONGS__ = data; })
  .catch(() => { window.__MOCK_SONGS__ = []; });
