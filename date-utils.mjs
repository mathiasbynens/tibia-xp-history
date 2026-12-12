export const getDateIds = (now = Temporal.Now.zonedDateTimeISO('Europe/Berlin')) => {
	// The daily snapshot window starts at 03:00 Europe/Berlin (CET/CEST).
	// Before 03:00 Berlin time, treat a delayed run as belonging to the
	// previous calendar day.
	let today = now.toPlainDate();
	if (now.hour < 3) {
		today = today.subtract({ days: 1 });
	}
	const yesterday = today.subtract({ days: 1 });
	return {
		yesterday: yesterday.toString(),
		today: today.toString(),
	};
};
