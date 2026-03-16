import { Play } from 'lucide-react'
import React, { useState } from 'react'
import ReactPlayer from 'react-player'

const Player = ReactPlayer as React.ComponentType<React.ComponentProps<typeof ReactPlayer>>

const CoachVideoCard = () => {
  const [playing, setPlaying] = useState(false)

  const thumbnailUrl = 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop'
  const videoUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' // Placeholder video

  return (
    <div className="relative w-full h-[240px] rounded-2xl overflow-hidden group shadow-sm border border-border-gray-00000014 opacity-50 pointer-events-none">
      {playing ? (
        <div className="w-full h-full bg-black">
          <Player src={videoUrl} playing={playing} controls={true} width="100%" height="100%" style={{ borderRadius: '1rem' }} />
        </div>
      ) : (
        <div className="relative w-full h-full" onClick={() => setPlaying(true)}>
          <img src={thumbnailUrl} alt="Video Thumbnail" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
              <Play className="w-6 h-6 text-white fill-white" />
            </div>
          </div>

          <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
            <div className="text-white">
              <h3 className="fs-18 font-bold mb-1">Getting started with Molt</h3>
              <p className="fs-12 font-normal text-white/80 max-w-[280px]">Quick walkthrough on adding clients, assigning plans, and tracking progress.</p>
            </div>
            <div className="bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-white fs-12 font-medium">3 min</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CoachVideoCard
