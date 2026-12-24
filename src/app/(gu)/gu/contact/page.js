import Page, { metadata as baseMetadata } from '../../../(en)/contact/page';
import { guMetadata } from '../../../../lib/gu';
import { pageDescriptionsGu } from '../../../../data/seo-descriptions-gu';

export const metadata = guMetadata(baseMetadata, pageDescriptionsGu['contact']);
export default Page;
