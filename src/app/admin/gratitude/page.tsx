import { getGratitude } from '@/actions/auth/gratitude/get-gratitude';
import { FormGratitude } from '@/components/ui/admin/gratitude/FormGratitude';
import { Wrapper } from '@/components';
import siteId from '@/utils/getSiteId';

export default async function GratitudePage() {
  const gratitude = await getGratitude(siteId);

  return (
    <Wrapper>
      <div className="container-fluid relative px-3">
        <div className="layout-specing">
          <div className="flex justify-between items-center">
            {gratitude && siteId ? (
              <FormGratitude gratitude={gratitude} siteId={siteId} />
            ) : (
              <FormGratitude siteId={siteId} />
            )}
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
