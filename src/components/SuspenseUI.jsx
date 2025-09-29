import React from 'react'

export function SuspenseUI() {
  return (
    <div className='flex items-center justify-center min-h-screen gap-2'>
        <h1 className='font-bold text-xl'>Fashion Boutique</h1>
        <div className='animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500'></div>
    </div>
  )
}
