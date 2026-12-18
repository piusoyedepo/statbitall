// Newsletter settings: the one place to change where sign-ups go.
//
// To switch to Substack: paste your publication address below, e.g.
//   export const SUBSTACK_URL = 'https://statbitall.substack.com';
// Leave it empty and the forms keep using Buttondown.
export const SUBSTACK_URL = 'https://statbitall.substack.com';

const BUTTONDOWN_FORM = 'https://buttondown.com/api/emails/embed-subscribe/statbitall';
const BUTTONDOWN_PAGE = 'https://buttondown.com/statbitall';

// Where the email form posts to
export const NEWSLETTER_FORM_ACTION = SUBSTACK_URL
  ? `${SUBSTACK_URL.replace(/\/$/, '')}/api/v1/free?nojs=true`
  : BUTTONDOWN_FORM;

// Where a plain "Subscribe" link points
export const NEWSLETTER_PAGE = SUBSTACK_URL
  ? `${SUBSTACK_URL.replace(/\/$/, '')}/subscribe`
  : BUTTONDOWN_PAGE;

// Substack's official embedded sign-up box (subscribes in one step, on our page)
export const NEWSLETTER_EMBED = SUBSTACK_URL
  ? `${SUBSTACK_URL.replace(/\/$/, '')}/embed`
  : '';
