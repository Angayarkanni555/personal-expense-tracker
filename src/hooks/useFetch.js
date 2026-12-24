import { useEffect, useState } from 'react'

const BASE = 'https://fakestoreapi.com'

export default function useFetch(path) {
  const [state, setState] = useState({ path, data: null, loading: true, error: false })

  useEffect(() => {
    const controller = new AbortController()
    setState({ path, data: null, loading: true, error: false })
    fetch(BASE + path, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then((data) => setState({ path, data, loading: false, error: false }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ path, data: null, loading: false, error: true })
      })
    return () => controller.abort()
  }, [path])

  // Never return the previous page's data while a new path is loading
  return state.path === path ? state : { data: null, loading: true, error: false }
}
