const { getNotes, saveNotes, getSettings, saveSettings } = require('../../utils/storage')

Page({
  data: {
    theme: 'light',
    backupText: ''
  },

  onShow() {
    const { theme } = getSettings()
    this.setData({ theme })
  },

  onThemeChange(e) {
    const theme = e.detail.value
    this.setData({ theme })
    saveSettings({ theme })
    wx.showToast({ title: '设置已保存', icon: 'none' })
  },

  exportBackup() {
    const payload = {
      exportedAt: new Date().toISOString(),
      notes: getNotes()
    }
    const backupText = JSON.stringify(payload)
    this.setData({ backupText })
    wx.setClipboardData({ data: backupText })
  },

  onBackupInput(e) {
    this.setData({ backupText: e.detail.value })
  },

  importBackup() {
    try {
      const payload = JSON.parse(this.data.backupText || '{}')
      if (!Array.isArray(payload.notes)) {
        wx.showToast({ title: '备份格式错误', icon: 'none' })
        return
      }
      saveNotes(payload.notes)
      wx.showToast({ title: '恢复成功' })
    } catch (err) {
      wx.showToast({ title: 'JSON 无法解析', icon: 'none' })
    }
  }
})
