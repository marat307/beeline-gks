import { useState } from 'react'
import { loadData, saveData } from '../data/defaults'

export function useData() {
  const [data, setData] = useState(loadData)

  const update = (newData) => {
    saveData(newData)
    setData(newData)
  }

  return { data, update }
}
