const NOTES_KEY = 'NOTES_V1'
const SETTINGS_KEY = 'SETTINGS_V1'

function getNotes() {
  return wx.getStorageSync(NOTES_KEY) || []
}

function saveNotes(notes) {
  wx.setStorageSync(NOTES_KEY, notes)
}

function getSettings() {
  return (
    wx.getStorageSync(SETTINGS_KEY) || {
      theme: 'light'
    }
  )
}

function saveSettings(settings) {
  wx.setStorageSync(SETTINGS_KEY, settings)
}

module.exports = {
  getNotes,
  saveNotes,
  getSettings,
  saveSettings
}
