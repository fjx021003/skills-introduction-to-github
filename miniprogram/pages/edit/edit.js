const { getNotes, saveNotes } = require('../../utils/storage')

Page({
  data: {
    id: '',
    title: '',
    content: '',
    category: 'work',
    dueDate: '',
    categories: [
      { label: '工作', value: 'work' },
      { label: '生活', value: 'life' },
      { label: '学习', value: 'study' }
    ]
  },

  onLoad(options) {
    if (!options.id) return
    const note = getNotes().find((n) => n.id === options.id)
    if (!note) return

    this.setData({
      id: note.id,
      title: note.title,
      content: note.content,
      category: note.category,
      dueDate: note.dueDate || ''
    })
  },

  onTitleInput(e) {
    this.setData({ title: e.detail.value })
  },

  onContentInput(e) {
    this.setData({ content: e.detail.value })
  },

  onCategoryChange(e) {
    this.setData({ category: this.data.categories[e.detail.value].value })
  },

  onDateChange(e) {
    this.setData({ dueDate: e.detail.value })
  },

  save() {
    const { id, title, content, category, dueDate } = this.data
    if (!title.trim()) {
      wx.showToast({ title: '标题不能为空', icon: 'none' })
      return
    }

    const now = Date.now()
    const notes = getNotes()

    if (id) {
      const updated = notes.map((n) =>
        n.id === id
          ? {
              ...n,
              title: title.trim(),
              content: content.trim(),
              category,
              dueDate,
              updatedAt: now
            }
          : n
      )
      saveNotes(updated)
      wx.showToast({ title: '已更新' })
    } else {
      const note = {
        id: `n_${now}_${Math.random().toString(36).slice(2, 7)}`,
        title: title.trim(),
        content: content.trim(),
        category,
        dueDate,
        completed: false,
        createdAt: now,
        updatedAt: now
      }
      notes.unshift(note)
      saveNotes(notes)
      wx.showToast({ title: '已保存' })
    }

    setTimeout(() => wx.navigateBack(), 350)
  }
})
