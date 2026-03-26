const { getNotes, saveNotes, getSettings } = require('../../utils/storage')

Page({
  data: {
    notes: [],
    displayNotes: [],
    keyword: '',
    filterCategory: 'all',
    filterDate: '',
    categories: [
      { label: '全部', value: 'all' },
      { label: '工作', value: 'work' },
      { label: '生活', value: 'life' },
      { label: '学习', value: 'study' }
    ],
    theme: 'light'
  },

  onShow() {
    const { theme } = getSettings()
    this.setData({ theme })
    this.refreshNotes()
  },

  refreshNotes() {
    const notes = getNotes().sort((a, b) => b.createdAt - a.createdAt)
    this.setData({ notes }, () => this.applyFilter())
  },

  applyFilter() {
    const { notes, keyword, filterCategory, filterDate } = this.data
    const displayNotes = notes.filter((n) => {
      const matchesKeyword =
        !keyword ||
        n.title.toLowerCase().includes(keyword.toLowerCase()) ||
        n.content.toLowerCase().includes(keyword.toLowerCase())
      const matchesCategory = filterCategory === 'all' || n.category === filterCategory
      const matchesDate = !filterDate || n.dueDate === filterDate
      return matchesKeyword && matchesCategory && matchesDate
    })
    this.setData({ displayNotes })
  },

  onKeywordInput(e) {
    this.setData({ keyword: e.detail.value }, () => this.applyFilter())
  },

  onCategoryTap(e) {
    this.setData({ filterCategory: e.currentTarget.dataset.value }, () => this.applyFilter())
  },

  onDateChange(e) {
    this.setData({ filterDate: e.detail.value }, () => this.applyFilter())
  },

  clearDateFilter() {
    this.setData({ filterDate: '' }, () => this.applyFilter())
  },

  toggleDone(e) {
    const id = e.currentTarget.dataset.id
    const notes = getNotes().map((n) =>
      n.id === id ? { ...n, completed: !n.completed, updatedAt: Date.now() } : n
    )
    saveNotes(notes)
    this.refreshNotes()
  },

  removeNote(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '删除确认',
      content: '确定删除这条记录吗？',
      success: ({ confirm }) => {
        if (!confirm) return
        const notes = getNotes().filter((n) => n.id !== id)
        saveNotes(notes)
        this.refreshNotes()
      }
    })
  },

  goAdd() {
    wx.navigateTo({ url: '/pages/edit/edit' })
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` })
  },

  goSettings() {
    wx.navigateTo({ url: '/pages/settings/settings' })
  }
})
