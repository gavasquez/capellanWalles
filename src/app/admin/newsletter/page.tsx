import { getNewsletter } from '@/actions/auth/newsletter/get-newsletter';
import { FormNewsletter } from '@/components/ui/admin/newsletter/FormNewsletter';
import { Wrapper } from '@/components';
import siteId from '@/utils/getSiteId';

export default async function NewsletterPage() {
  const newsletter = await getNewsletter(siteId);

  return (
    <Wrapper>
      <div className="container-fluid relative px-3">
        <div className="layout-specing">
          <div className="flex justify-between items-center">
            {newsletter && siteId ? (
              <FormNewsletter newsletter={newsletter} siteId={siteId} />
            ) : (
              <FormNewsletter siteId={siteId} />
            )}
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
