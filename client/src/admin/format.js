export const STATUSES = ['new', 'contacted', 'closed', 'spam'];
export const label = (status) => status[0].toUpperCase() + status.slice(1);
export const when = (iso) => new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Dhaka' }).format(new Date(iso));
