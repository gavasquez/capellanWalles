import { getResources } from '@/actions/auth/resources/get-resources';
import { FormResources } from '@/components/ui/admin/resources/FormResources';
import { Wrapper } from '@/components';
import siteId from '@/utils/getSiteId';

export default async function ResourcesPage() {
  const resources = await getResources(siteId);

  return (
    <Wrapper>
      <div className="container-fluid relative px-3">
        <div className="layout-specing">
          <div className="flex justify-between items-center">
            <FormResources resources={resources} siteId={siteId} />
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
