'use client'

import { useEffect, useState } from 'react'
import { VideoContent } from '@/components/video-content'
import videosData from '@/navsphere/content/videos.json'
import siteDataRaw from '@/navsphere/content/site.json'
import { getProcessedData } from '@/lib/data-loader'

export function VideosClient() {
  // 首屏用打包数据（秒开），挂载后拉取数据仓库的实时数据覆盖
  const [data, setData] = useState(() => getProcessedData(videosData, siteDataRaw))

  useEffect(() => {
    let cancelled = false
    fetch('/api/videos')
      .then(res => res.json())
      .then(raw => {
        if (cancelled) return
        // ok === false 表示接口读取失败，保留首屏数据，避免误清空
        if (raw && raw.ok !== false && Array.isArray(raw.navigationItems)) {
          setData(getProcessedData(raw, siteDataRaw))
        }
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  return (
    <VideoContent navigationData={data.navigationData} siteData={data.siteData} />
  )
}