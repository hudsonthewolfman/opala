/**
 * Which Wix site this frontend reads from. Neither value is a secret: the client ID is sent
 * to Wix by every visitor's session, and the form ID only names a form.
 * Both can be overridden with environment variables at build time (see `.env.example`).
 */
export const WIX_CLIENT_ID: string =
	import.meta.env.PUBLIC_WIX_CLIENT_ID || '010e7071-07ee-433e-8dae-0ca849b4e47e';

export const WIX_CONTACT_FORM_ID: string =
	import.meta.env.PUBLIC_WIX_CONTACT_FORM_ID || 'e4940ebe-e5a3-4281-b868-91c4bd12fdfc';
