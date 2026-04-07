import { reactive } from 'vue'

export const store = reactive({
  user: null,
  attendances: [
    { id: 1, date: '2026-04-07', name: 'María López', status: 'Presente' },
    { id: 2, date: '2026-04-07', name: 'Carlos García', status: 'Ausente' },
    { id: 3, date: '2026-04-07', name: 'Ana Pérez', status: 'Presente' },
  ],

  token: localStorage.getItem('token'),

  async login(username, password) {
    const res = await request("login", { username, password })

    if (!res.success) return false

    this.token = res.token
    localStorage.setItem("token", res.token)

    this.user = JSON.parse(atob(res.token.split('.')[1]))
    return true
  },

  logout() {
    this.user = null
    this.token = null
    localStorage.removeItem("token")
  }





  
})
