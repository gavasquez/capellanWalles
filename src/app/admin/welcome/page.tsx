import { getWelcome } from '@/actions/auth/welcome/get-welcome';
import { FormWelcome } from '@/components/ui/admin/welcome/FormWelcome';
import { Wrapper } from '@/components';
import siteId from '@/utils/getSiteId';

export default async function WelcomePage() {
  const welcome = await getWelcome(siteId);

  return (
    <Wrapper>
      <div className="container-fluid relative px-3">
        <div className="layout-specing">
          <div className="flex justify-between items-center">
            {welcome && siteId ? (
              <FormWelcome welcome={welcome} siteId={siteId} />
            ) : (
              <FormWelcome siteId={siteId} />
            )}
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
