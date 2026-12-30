export const load = async ({ fetch }) => {
	const response = await fetch('https://personal-site-backend.avoidofme.workers.dev/guestbook');
	const { entries } = await response.json();
	return {
		entries
	};
};
