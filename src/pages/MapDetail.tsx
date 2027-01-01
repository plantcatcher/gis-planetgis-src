import { useParams } from 'react-router-dom';
import { getVizMap } from '@/lib/vizmaps';
import ContentDetail from './ContentDetail';

// 只在地图路由引入资产登记册，避免首页、搜索和普通文章下载全部地图数据。
export default function MapDetail() {
  const { slug } = useParams();
  return <ContentDetail type="map" viz={getVizMap(slug)} />;
}
