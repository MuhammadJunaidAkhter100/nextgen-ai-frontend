/* eslint-disable indent */
/* eslint-disable no-tabs */
/* eslint-disable import/prefer-default-export */

export const timeDurationFormatter = (durationString) => {
	// Round down the seconds to the nearest whole number
	const totalSeconds = Math.floor(durationString);
	const hours = Math.floor(totalSeconds / 3600);
	const remainingSecondsAfterHours = totalSeconds % 3600;
	const minutes = Math.floor(remainingSecondsAfterHours / 60);
	const remainingSeconds = remainingSecondsAfterHours % 60;

	let formattedTime = '';

	if (hours > 0) {
		formattedTime += `${hours} hour${hours > 1 ? 's' : ''}`;
	}
	if (minutes > 0 || hours > 0) {
		formattedTime += ` ${minutes} minute${minutes > 1 ? 's' : ''}`;
	}
	formattedTime += ` ${remainingSeconds} second${
		remainingSeconds !== 1 ? 's' : ''
	}`;

	return formattedTime;
};
