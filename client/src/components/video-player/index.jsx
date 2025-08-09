"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import ReactPlayer from "react-player"
import { Slider } from "../ui/slider"
import { Button } from "../ui/button"
import {
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Settings,
  PictureInPicture,
} from "lucide-react"

function VideoPlayer({ width = "100%", height = "100%", url, onProgressUpdate, progressData }) {
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const [muted, setMuted] = useState(false)
  const [played, setPlayed] = useState(0)
  const [seeking, setSeeking] = useState(false)
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [showSpeedOptions, setShowSpeedOptions] = useState(false)

  const playerRef = useRef(null)
  const playerContainerRef = useRef(null)
  const controlsTimeoutRef = useRef(null)

  function handlePlayAndPause() {
    setPlaying(!playing)
  }

  function handleProgress(state) {
    if (!seeking) {
      setPlayed(state.played)
    }
  }

  function handleReady() {
    setIsLoading(false)
  }

  function handleRewind() {
    playerRef?.current?.seekTo(playerRef?.current?.getCurrentTime() - 10)
  }

  function handleForward() {
    playerRef?.current?.seekTo(playerRef?.current?.getCurrentTime() + 10)
  }

  function handleToggleMute() {
    setMuted(!muted)
  }

  function handleSeekChange(newValue) {
    setPlayed(newValue[0])
    setSeeking(true)
  }

  function handleSeekMouseUp() {
    setSeeking(false)
    playerRef.current?.seekTo(played)
  }

  function handleVolumeChange(newValue) {
    setVolume(newValue[0])
  }

  function pad(string) {
    return ("0" + string).slice(-2)
  }

  function formatTime(seconds) {
    const date = new Date(seconds * 1000)
    const hh = date.getUTCHours()
    const mm = date.getUTCMinutes()
    const ss = pad(date.getUTCSeconds())

    if (hh) {
      return `${hh}:${pad(mm)}:${ss}`
    }

    return `${mm}:${ss}`
  }

  const handleFullScreen = useCallback(() => {
    if (!isFullScreen) {
      if (playerContainerRef?.current.requestFullscreen) {
        playerContainerRef?.current?.requestFullscreen()
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
  }, [isFullScreen])

  function handleMouseMove() {
    setShowControls(true)
    clearTimeout(controlsTimeoutRef.current)
    controlsTimeoutRef.current = setTimeout(() => {
      if (playing) {
        setShowControls(false)
      }
    }, 3000)
  }

  function handleKeyPress(e) {
    switch (e.key) {
      case " ":
        e.preventDefault()
        handlePlayAndPause()
        break
      case "ArrowLeft":
        e.preventDefault()
        handleRewind()
        break
      case "ArrowRight":
        e.preventDefault()
        handleForward()
        break
      case "f":
      case "F":
        e.preventDefault()
        handleFullScreen()
        break
      case "m":
      case "M":
        e.preventDefault()
        handleToggleMute()
        break
    }
  }

  useEffect(() => {
    const handleFullScreenChange = () => {
      setIsFullScreen(document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handleFullScreenChange)
    document.addEventListener("keydown", handleKeyPress)

    return () => {
      document.removeEventListener("fullscreenchange", handleFullScreenChange)
      document.removeEventListener("keydown", handleKeyPress)
    }
  }, [playing])

  useEffect(() => {
    if (played === 1) {
      onProgressUpdate({
        ...progressData,
        progressValue: played,
      })
    }
  }, [played])

  return (
    <div
      ref={playerContainerRef}
      className={`relative bg-black rounded-lg overflow-hidden shadow-2xl transition-all duration-300 ease-in-out ${
        isFullScreen ? "w-screen h-screen rounded-none" : ""
      }`}
      style={{ width, height }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => !playing || setShowControls(false)}
      tabIndex={0}
    >
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-10">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
            <p className="text-white/80 text-sm font-medium">Loading video...</p>
          </div>
        </div>
      )}

      {/* Video Player */}
      <ReactPlayer
        ref={playerRef}
        className="absolute top-0 left-0"
        width="100%"
        height="100%"
        url={url}
        playing={playing}
        volume={volume}
        muted={muted}
        playbackRate={playbackRate}
        onProgress={handleProgress}
        onReady={handleReady}
        onBuffer={() => setIsLoading(true)}
        onBufferEnd={() => setIsLoading(false)}
      />

      {/* Play Button Overlay */}
      {!playing && !isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px] transition-all duration-300">
          <Button
            onClick={handlePlayAndPause}
            size="lg"
            className="w-20 h-20 rounded-full bg-white/90 hover:bg-white text-black hover:text-black shadow-2xl backdrop-blur-sm transition-all duration-300 hover:scale-110"
          >
            <Play className="h-8 w-8 ml-1" />
          </Button>
        </div>
      )}

      {/* Controls */}
      <div
        className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent backdrop-blur-sm transition-all duration-300 ${
          showControls ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        {/* Progress Bar */}
        <div className="px-4 pt-6 pb-2">
          <Slider
            value={[played * 100]}
            max={100}
            step={0.1}
            onValueChange={(value) => handleSeekChange([value[0] / 100])}
            onValueCommit={handleSeekMouseUp}
            className="w-full cursor-pointer"
          />
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-between px-4 pb-4">
          <div className="flex items-center space-x-2">
            {/* Play/Pause */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePlayAndPause}
              className="text-white hover:text-white hover:bg-white/20 transition-all duration-200"
            >
              {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </Button>

            {/* Rewind */}
            <Button
              onClick={handleRewind}
              variant="ghost"
              size="icon"
              className="text-white hover:text-white hover:bg-white/20 transition-all duration-200"
              title="Rewind 10s (←)"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>

            {/* Forward */}
            <Button
              onClick={handleForward}
              variant="ghost"
              size="icon"
              className="text-white hover:text-white hover:bg-white/20 transition-all duration-200"
              title="Forward 10s (→)"
            >
              <RotateCw className="h-4 w-4" />
            </Button>

            {/* Volume */}
            <div className="flex items-center space-x-2">
              <Button
                onClick={handleToggleMute}
                variant="ghost"
                size="icon"
                className="text-white hover:text-white hover:bg-white/20 transition-all duration-200"
                title="Mute (M)"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
              <Slider
                value={[volume * 100]}
                max={100}
                step={1}
                onValueChange={(value) => handleVolumeChange([value[0] / 100])}
                className="w-20 cursor-pointer"
              />
            </div>

            {/* Time Display */}
            <div className="text-white text-sm font-medium bg-black/30 px-2 py-1 rounded backdrop-blur-sm">
              {formatTime(played * (playerRef?.current?.getDuration() || 0))} /{" "}
              {formatTime(playerRef?.current?.getDuration() || 0)}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Playback Speed */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:text-white hover:bg-white/20 transition-all duration-200 text-xs font-medium min-w-[3rem] peer"
                onMouseEnter={() => setShowSpeedOptions(true)}
              >
                {playbackRate}x
              </Button>
              <div
                className={`absolute bottom-full right-0 mb-2 bg-black/90 backdrop-blur-sm rounded-lg p-2 transition-all duration-200 ${
                  showSpeedOptions ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
                onMouseEnter={() => setShowSpeedOptions(true)}
                onMouseLeave={() => setShowSpeedOptions(false)}
              >
                <div className="flex flex-col space-y-1">
                  {[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => {
                        setPlaybackRate(rate)
                        setShowSpeedOptions(false)
                      }}
                      className={`text-xs px-2 py-1 rounded text-left transition-colors duration-200 ${
                        playbackRate === rate ? "bg-blue-500 text-white" : "text-white/80 hover:bg-white/20"
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Settings */}
            {/* <Button
              variant="ghost"
              size="icon"
              className="text-white hover:text-white hover:bg-white/20 transition-all duration-200"
              title="Settings"
            >
              <Settings className="h-4 w-4" />
            </Button> */}

            {/* Picture in Picture */}
            {!isFullScreen && (
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:text-white hover:bg-white/20 transition-all duration-200"
                title="Picture in Picture"
                onClick={() => {
                  if (playerRef.current?.getInternalPlayer()?.requestPictureInPicture) {
                    playerRef.current.getInternalPlayer().requestPictureInPicture()
                  }
                }}
              >
                <PictureInPicture className="h-4 w-4" />
              </Button>
            )}

            {/* Fullscreen */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleFullScreen}
              className="text-white hover:text-white hover:bg-white/20 transition-all duration-200"
              title="Fullscreen (F)"
            >
              {isFullScreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts Hint */}
      {showControls && !isFullScreen && (
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-2 text-white/80 text-xs opacity-0 hover:opacity-100 transition-all duration-300">
          <div className="space-y-1">
            <div>Space: Play/Pause</div>
            <div>← →: Seek 10s</div>
            <div>F: Fullscreen</div>
            <div>M: Mute</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VideoPlayer
