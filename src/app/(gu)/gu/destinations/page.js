import Page, { metadata as baseMetadata } from '../../../(en)/destinations/page';
import { guMetadata } from '../../../../lib/gu';
import { pageDescriptionsGu } from '../../../../data/seo-descriptions-gu';

export const metadata = guMetadata(baseMetadata, pageDescriptionsGu['destinations']);
export default Page;
