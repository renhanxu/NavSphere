'use client'

import { useEffect, useState } from 'react'
import { NavigationContent } from '@/components/navigation-content'
import navigationData from '@/navsphere/content/navigation.json'
import siteDataRaw from '@/navsphere/content/site.json'
import { getProcessedData } from '@/lib/data-loader'

export function HomeClient() {
  // 首屏用打包数据（秒开），挂载后拉取数据仓库的实时数据覆盖
  const [data, setData] = useState(() => getProcessedData(navigationData, siteDataRaw))

  useEffect(() => {
    let cancelled = false
    fetch('/api/home/navigation')
      .then(res => res.json())
      .then(raw => {
        if (cancelled) return
        if (raw && Array.isArray(raw.navigationItems) && raw.navigationItems.length > 0) {
          setData(getProcessedData(raw, siteDataRaw))
        }
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  return (
    <>
      <NavigationContent navigationData={data.navigationData} siteData={data.siteData} />
    </>
  )
}
