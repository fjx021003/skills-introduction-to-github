const { getNotes, saveNotes } = require('../../utils/storage')

Page({
  data: {
    note: null
  },

  onShow() {
    const id = this.options.id
    const note = getNotes().find((n) => n.id === id) || null
    this.setData({ note })
  },

  toggleDone() {
    const { note } = this.data
    if (!note) return

    const notes = getNotes().map((n) =>
      n.id === note.id ? { ...n, completed: !n.completed, updatedAt: Date.now() } : n
    )
    saveNotes(notes)
    this.onShow()
  },

  goEdit() {
    const { note } = this.data
    if (!note) return
    wx.navigateTo({ url: `/pages/edit/edit?id=${note.id}` })
  },

  deleteNote() {
    const { note } = this.data
    if (!note) return
    wx.showModal({
      title: '删除确认',
      content: '确认删除该记录？',
      success: ({ confirm }) => {
        if (!confirm) return
        const notes = getNotes().filter((n) => n.id !== note.id)
        saveNotes(notes)
        wx.showToast({ title: '已删除' })
        setTimeout(() => wx.navigateBack(), 300)
      }
    })
  }
})
