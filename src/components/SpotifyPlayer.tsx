'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { Play, Pause } from 'lucide-react'

interface SpotifyPlayerProps {
    trackUrl?: string
    albumArt?: string
    songName?: string
    artists?: string
    audioSrc?: string
}

export default function SpotifyPlayer({
    trackUrl = 'https://open.spotify.com/track/5VIDhfflRT4rT0TWpy9LXN',
    albumArt = 'https://i.scdn.co/image/ab67616d00001e02283dc1c25ba3030b0030f1bc',
    songName = 'Tum Prem Ho',
    artists = 'Mohit Lalwani',
    audioSrc = '/audio/TumPremHo.mp3'
}: SpotifyPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(302) // 5:02 = 302 seconds
    const [isExpanded, setIsExpanded] = useState(false)
    const audioRef = useRef<HTMLAudioElement>(null)
    const progressRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const audio = audioRef.current
        if (!audio) return

        const handleTimeUpdate = () => {
            setCurrentTime(audio.currentTime)
        }

        const handleLoadedMetadata = () => {
            if (audio.duration && !isNaN(audio.duration) && audio.duration > 0) {
                setDuration(audio.duration)
            }
        }

        const handleDurationChange = () => {
            if (audio.duration && !isNaN(audio.duration) && audio.duration > 0) {
                setDuration(audio.duration)
            }
        }

        const handleEnded = () => {
            setIsPlaying(false)
            setCurrentTime(0)
            setIsExpanded(false)
        }

        audio.addEventListener('timeupdate', handleTimeUpdate)
        audio.addEventListener('loadedmetadata', handleLoadedMetadata)
        audio.addEventListener('durationchange', handleDurationChange)
        audio.addEventListener('ended', handleEnded)

        if (audio.duration && !isNaN(audio.duration) && audio.duration > 0) {
            setDuration(audio.duration)
        }

        return () => {
            audio.removeEventListener('timeupdate', handleTimeUpdate)
            audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
            audio.removeEventListener('durationchange', handleDurationChange)
            audio.removeEventListener('ended', handleEnded)
        }
    }, [])

    const togglePlay = async () => {
        const audio = audioRef.current
        if (!audio) return

        if (isPlaying) {
            audio.pause()
            setIsPlaying(false)
        } else {
            setIsExpanded(true)
            try {
                await audio.play()
                setIsPlaying(true)
                if (audio.duration && !isNaN(audio.duration) && audio.duration > 0) {
                    setDuration(audio.duration)
                }
            } catch (error) {
                console.error('Error playing audio:', error)
            }
        }
    }

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const audio = audioRef.current
        const progressBar = progressRef.current
        if (!audio || !progressBar) return

        const rect = progressBar.getBoundingClientRect()
        const clickX = e.clientX - rect.left
        const width = rect.width
        const percentage = clickX / width
        const newTime = percentage * duration

        audio.currentTime = newTime
        setCurrentTime(newTime)
    }

    const formatTime = (time: number) => {
        if (!time || isNaN(time) || time <= 0) return '0:00'
        const minutes = Math.floor(time / 60)
        const seconds = Math.floor(time % 60)
        return `${minutes}:${seconds.toString().padStart(2, '0')}`
    }

    const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0

    return (
        <div className="w-full">
            <audio ref={audioRef} src={audioSrc} preload="auto" />

            {/* Main Card */}
            <div className="bg-[var(--surface)] rounded-xl border border-[var(--border-hairline)] p-4 sm:p-5">
                {/* Top Row - Album art, info, and play button */}
                <div className="flex items-center gap-4">
                    {/* Album Art */}
                    <div className="shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden border border-[var(--border-hairline)]">
                        <Image
                            src={albumArt}
                            alt={songName}
                            width={64}
                            height={64}
                            className="w-full h-full object-cover"
                            unoptimized
                        />
                    </div>

                    {/* Song Info */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                            <svg
                                viewBox="0 0 24 24"
                                className="w-3.5 h-3.5 text-[#1DB954]"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                            </svg>
                            <span className="text-xs font-medium text-[var(--ink-muted)]">Last played</span>
                        </div>

                        <a
                            href={trackUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[var(--ink-primary)] text-sm sm:text-base hover:underline cursor-pointer block truncate"
                        >
                            {songName}
                        </a>

                        <p className="text-xs sm:text-[13px] text-[var(--ink-muted)] truncate">
                            {artists}
                        </p>
                    </div>

                    {/* Play/Pause Button */}
                    <button
                        onClick={togglePlay}
                        className="shrink-0 w-10 h-10 flex items-center justify-center rounded-full border border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] transition-colors bg-[var(--surface)] cursor-pointer"
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                        {isPlaying ? (
                            <Pause className="w-4 h-4 text-[var(--ink-primary)]" fill="currentColor" />
                        ) : (
                            <Play className="w-4 h-4 text-[var(--ink-primary)] ml-0.5" fill="currentColor" />
                        )}
                    </button>
                </div>

                {/* Expanded Player - Progress Bar */}
                {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-[var(--border-hairline)]">
                        <div className="flex items-center gap-3">
                            <span className="text-xs text-[var(--ink-muted)] w-8 text-right tabular-nums">
                                {formatTime(currentTime)}
                            </span>

                            <div
                                ref={progressRef}
                                onClick={handleProgressClick}
                                className="flex-1 relative h-1 cursor-pointer group"
                            >
                                <div className="absolute inset-0 bg-[var(--surface-hover)] rounded-full" />
                                <div
                                    className="absolute left-0 top-0 bottom-0 bg-[#1DB954] rounded-full transition-all"
                                    style={{ width: `${progressPercent}%` }}
                                />
                                <div
                                    className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-[#1DB954] rounded-full"
                                    style={{ left: `calc(${Math.min(Math.max(progressPercent, 0), 100)}% - 5px)` }}
                                />
                            </div>

                            <span className="text-xs text-[var(--ink-muted)] w-8 tabular-nums">
                                {formatTime(duration)}
                            </span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
