import type { ComponentProps } from 'react';
import dynamic from 'next/dynamic';
import type MapView from '@/components/map/MapView';

const DynamicMap = dynamic(() => import('@/components/map/MapView'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-cream-200 animate-pulse flex items-center justify-center">
      <p className="text-charcoal-300">Đang tải bản đồ...</p>
    </div>
  ),
}) as React.ComponentType<ComponentProps<typeof MapView>>;

export default DynamicMap;
