/* eslint-disable indent */
/* eslint-disable no-tabs */
/* eslint-disable import/prefer-default-export */

export const dateFormatter = (dateString) => {
	const date = new Date(dateString);
	const dateOptions = {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		hour: 'numeric',
		minute: 'numeric',
	};

	let formattedDateTime = date.toLocaleString('en-US', dateOptions);

	const hour = date.getHours();
	const formattedHour = hour % 12 || 12;
	const minutes = date.getMinutes();
	const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
	const amPm = hour < 12 ? 'AM' : 'PM';

	formattedDateTime = formattedDateTime.replace(/ at \d+:\d+ [AP]M/, '');
	formattedDateTime += `, ${formattedHour}:${formattedMinutes} ${amPm}`;

	return formattedDateTime;
};

export const justTheDateFormat = (dateString) => {
	const date = new Date(dateString);
	const dateOptions = {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	};

	let formattedDateTime = date.toLocaleString('en-US', dateOptions);

	return formattedDateTime;
};

export const justTheTimeFormat = (dateString) => {
	const date = new Date(dateString);
	const timeOptions = {
		hour: 'numeric',
		minute: 'numeric',
	};

	let formattTime = date.toLocaleString('en-US', timeOptions);

	const formattedTime = formattTime.replace(/ at \d+:\d+ [AP]M/, '');

	return formattedTime;
};

export const daysAgoFromCurrentDate = (dateString) => {
	const pastDate = new Date(dateString);
	const currentDate = new Date();

	const timeDifference = currentDate.getTime() - pastDate.getTime();
	const dayDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

	let day = '';

	if (dayDifference === 0) {
		day = 'today';
	}

	if (dayDifference === 1) {
		day = 'yesterday';
	}

	if (dayDifference > 1) {
		day = `${dayDifference} days ago`;
	}

	return day;
};
