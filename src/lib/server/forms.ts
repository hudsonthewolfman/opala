import type { AstroCookies as Cookies } from 'astro';
import { WIX_CONTACT_FORM_ID } from '$lib/config';
import { withVisitor, wixConfigured, wixRequest, WixError } from './wix';

/**
 * Wix Forms → the Enquire page posts into the site's existing contact form, so messages keep
 * arriving in the Wix inbox and trigger the same notifications as before.
 *
 * The keys below are that form's field keys. If the form is rebuilt in Wix, update them here
 * (Wix dashboard → Forms → the form → field settings → "Field key").
 */
const FIELDS = {
	first: 'first_name_a946',
	last: 'last_name_e243',
	email: 'email_a7b6',
	message: 'message'
} as const;

export type Enquiry = { first: string; last: string; email: string; message: string };

export async function submitEnquiry(cookies: Cookies, enquiry: Enquiry): Promise<void> {
	const formId = WIX_CONTACT_FORM_ID;
	if (!wixConfigured() || !formId) {
		throw new WixError(0, 'NOT_CONFIGURED', 'The contact form is not connected to Wix');
	}
	await withVisitor(cookies, (client) =>
		wixRequest('/form-submission-service/v4/submissions', {
			client,
			body: {
				submission: {
					formId,
					submissions: {
						[FIELDS.first]: enquiry.first,
						[FIELDS.last]: enquiry.last,
						[FIELDS.email]: enquiry.email,
						[FIELDS.message]: enquiry.message
					}
				}
			}
		})
	);
}
