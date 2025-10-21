// utils/cookieUtils.js

export const getCookie = (name) => {
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop().split(';').shift()
  return null
}


export const setCookie = (name, value, maxAge = 7200) => {
  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}`
}

export const deleteCookie = (name) => {
  document.cookie = `${name}=; path=/; max-age=0`
}

export const parseJWT = (token) => {
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    return JSON.parse(jsonPayload)
  } catch (error) {
    console.error('Error parsing JWT:', error)
    return null
  }
}

export const getCurrentUser = () => {
  const token = getCookie('token')
  const isAuthenticated = getCookie('isAuthenticated') === 'true'
  
  if (!token || !isAuthenticated) {
    return null
  }
  
  const payload = parseJWT(token)
  if (!payload) {
    return null
  }
  
  if (payload.exp && payload.exp * 1000 < Date.now()) {
    deleteCookie('token')
    deleteCookie('isAuthenticated')
    return null
  }
  
  return {
    id: payload.id || payload._id || payload.userId || payload.sub,
    email: payload.email,
    role: payload.role,
    name: payload.username || payload.name,
    ...payload 
  }
}


export const isAuthenticated = () => {
  return getCurrentUser() !== null
}


export const hasRole = (role) => {
  const user = getCurrentUser()
  return user && user.role === role
}


export const hasAnyRole = (roles) => {
  const user = getCurrentUser()
  return user && roles.includes(user.role)
}


export const logout = () => {
  deleteCookie('token')
  deleteCookie('isAuthenticated')
}
