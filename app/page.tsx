'use client'

import { useState } from 'react'
import axios from 'axios'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function Home() {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  const handleQuery = async () => {
    setLoading(true)
    try {
      const res = await axios.post('http://127.0.0.1:8000/query', {
        question: query, // ✅ match backend's expected schema
      })
      setResponse(res.data.answer) // ✅ match backend's returned key
    } catch (err) {
      console.error(err)
      setResponse('❌ Error fetching response')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100">
      <Card className="w-full max-w-xl p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center">RAG Chat Interface</h1>

        <Input
          type="text"
          placeholder="Ask a question..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full"
        />

        <Button
          onClick={handleQuery}
          disabled={loading || !query.trim()}
          className="w-full"
        >
          {loading ? 'Querying...' : 'Ask'}
        </Button>

        <CardContent className="bg-white rounded-md shadow p-4 min-h-[100px] whitespace-pre-wrap">
          {response || 'Your response will appear here.'}
        </CardContent>
      </Card>
    </main>
  )
}
