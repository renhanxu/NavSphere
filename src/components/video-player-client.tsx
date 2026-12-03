'use client'

import { useEffect, useState } from 'react'
import { VideoPlayerPage } from '@/components/video-player-page'
import videosData from '@/navsphere/content/videos.json'
import siteDataRaw from '@/navsphere/content/site.json'
import { getProcessedData } from '@/lib/data-loader'

export function VideoPlayerClient() {
  // 首屏用打包数据（秒开），挂载后拉取数据仓库的实时数据覆盖
  const [data, setData] = useState(() => getProcessedData(videosData, siteDataRaw))
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let cancelled = false
    fetch('/api/videos')
      .then(res => res.json())
      .then(raw => {
        if (cancelled) return
        if (raw && raw.ok !== false && Array.isArray(raw.navigationItems)) {
          setData(getProcessedData(raw, siteDataRaw))
          setVersion(v => v + 1)
        }
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  return (
    <VideoPlayerPage
      key={version}
      navigationData={data.navigationData}
      siteData={data.siteData}
    />
  )
}