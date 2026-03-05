import React, { createContext, useContext, useReducer } from 'react'

const CartStateContext = createContext()
const CartDispatchContext = createContext()

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8080/api'

function cartReducer(state, action) {
  switch (action.type) {
    case 'SET':
      return { items: action.payload }
    case 'ADD':
      return { items: [...state.items, action.payload] }
    case 'REMOVE':
      return { items: state.items.filter((it) => it.id !== action.id) }
    case 'UPDATE':
      return {
        items: state.items.map((it) => (it.id === action.payload.id ? action.payload : it)),
      }
    case 'CLEAR':
      return { items: [] }
    default:
      throw new Error('Unknown action: ' + action.type)
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })
  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  )
}

export function useCart() {
  return useContext(CartStateContext)
}

export function useCartDispatch() {
  return useContext(CartDispatchContext)
}

// Helper functions that attempt to call backend endpoints and fallback to local dispatch on error.
export async function loadCartFromServer(dispatch) {
  try {
    const res = await fetch(`${API_BASE}/cart`)
    if (!res.ok) throw new Error('Failed to fetch')
    const data = await res.json()
    dispatch({ type: 'SET', payload: data.items || [] })
  } catch (e) {
    // fallback: keep local state (no-op)
    // console.warn('loadCartFromServer failed', e)
  }
}

export async function addItemToServer(dispatch, item) {
  try {
    const res = await fetch(`${API_BASE}/cart/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    })
    if (!res.ok) throw new Error('Failed to add')
    const created = await res.json()
    dispatch({ type: 'ADD', payload: created })
  } catch (e) {
    // fallback: local
    dispatch({ type: 'ADD', payload: item })
  }
}

export async function updateItemOnServer(dispatch, id, updates) {
  try {
    const res = await fetch(`${API_BASE}/cart/items/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    })
    if (!res.ok) throw new Error('Failed to update')
    const updated = await res.json()
    dispatch({ type: 'UPDATE', payload: updated })
  } catch (e) {
    // fallback: update locally
    dispatch({ type: 'UPDATE', payload: { id, ...updates } })
  }
}

export async function removeItemFromServer(dispatch, id) {
  try {
    const res = await fetch(`${API_BASE}/cart/items/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to delete')
    dispatch({ type: 'REMOVE', id })
  } catch (e) {
    // fallback: remove locally
    dispatch({ type: 'REMOVE', id })
  }
}

export async function clearCartOnServer(dispatch) {
  try {
    const res = await fetch(`${API_BASE}/cart`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to clear')
    dispatch({ type: 'CLEAR' })
  } catch (e) {
    dispatch({ type: 'CLEAR' })
  }
}
