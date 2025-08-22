export const getCurrentMonth = () => {
	const monthNames = [
		'January',
		'February',
		'March',
		'April',
		'May',
		'June',
		'July',
		'August',
		'September',
		'October',
		'November',
		'December',
	];

	const currentDate = new Date();
	const currentMonthIdx = currentDate.getMonth();
	const currentMonth = monthNames[currentMonthIdx];

	return currentMonth;
};

export const getDaysOfCurrentMonth = (calls) => {
	const currentDate = new Date();

	const year = currentDate.getFullYear();
	const month = currentDate.getMonth();
	const currentDay = currentDate.getDate();
	const daysInMonth = new Date(year, month + 1, 0).getDate();

	const days = [];

	for (let day = 1; day <= daysInMonth; day++) {
		const dateKey = new Date(year, month, day).toISOString().split('T')[0];
		const callCount = calls[dateKey] || 0;

		days.push({ day, calls: callCount });

		if (day === currentDay) {
			break;
		}
	}
	return days;
};
