import { reactive } from 'vue'

export const store = reactive({
  user: null,
  attendances: [
    { id: 1, date: '2026-04-07', name: 'María López', status: 'Presente' },
    { id: 2, date: '2026-04-07', name: 'Carlos García', status: 'Ausente' },
    { id: 3, date: '2026-04-07', name: 'Ana Pérez', status: 'Presente' },
  ],
  login(username, password) {
    if (username && password) {
      this.user = { name: username }
      return true
    }
    return false
  },
  logout() {
    this.user = null
  },
  addAttendance(name, status) {
    const id = this.attendances.length ? Math.max(...this.attendances.map((item) => item.id)) + 1 : 1
    this.attendances.unshift({ id, date: new Date().toISOString().slice(0, 10), name, status })
  },
})
