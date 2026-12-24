import { CitySellerPage } from "../../components/CitySellerPage";
import { getEsCityPage } from "../../data/esCityPages";
import NotFoundPage from "../NotFoundPage";

// Spanish city seller pages whose content lives in src/data/esCityPages.ts.
export default function EsVenderCityPage({ slug }: { slug: string }) {
  const content = getEsCityPage(slug);
  return content ? <CitySellerPage content={content} /> : <NotFoundPage />;
}
