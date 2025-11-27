import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { authAPI } from '../api/auth'
import { setUser, logout } from '../store/slices/authSlice'

function AuthInitializer() {
  const dispatch = useDispatch()
  const { token, user, isAuthenticated } = useSelector((state) => state.auth)

  useEffect(() => {
    // Если есть токен, но нет пользователя, загружаем данные пользователя
    if (token && !user && isAuthenticated) {
      authAPI.getMe()
        .then((userData) => {
          dispatch(setUser(userData))
        })
        .catch((error) => {
          console.error('Ошибка загрузки пользователя:', error)
          // Если токен невалидный, выходим
          dispatch(logout())
        })
    }
  }, [token, user, isAuthenticated, dispatch])

  return null
}

export default AuthInitializer

