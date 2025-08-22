/* eslint-disable */

import React from 'react';
import { styled } from '@mui/material/styles';
import { TextField } from '@mui/material';
// import MuiPhoneNumber from 'material-ui-phone-number';

const MobileNumberInput = styled(TextField)(({ theme }) => ({
	'& label.Mui-focused': {
		color: theme.palette.primary.main,
	},
	'& label': {
		color: theme.palette.text.secondary,
	},
	'& .MuiInputBase-input': {
		color: `${theme.palette.text.primary} !important`,
		paddingLeft: '12px !important',
	},
	'& .MuiOutlinedInput-root': {
		borderColor: `rgba(0,0,0,0.32) !important`,
		color: theme.palette.text.primary,
		borderRadius: `4px !important`,
		'&.Mui-focused .MuiOutlinedInput-notchedOutline': {
			borderColor: `${theme.palette.primary.main} !important`,
		},
		'&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
			borderColor: `rgba(0,0,0,0.32) !important`,
		},
		'&:hover .MuiOutlinedInput-notchedOutline': {
			borderColor: `${theme.palette.text.primary} !important`,
		},
		'& .MuiOutlinedInput-notchedOutline': {
			borderColor: `rgba(0,0,0,0.32) !important`,
			borderRadius: `4px !important`,
		},
		'&.Mui-disabled': {
			color: `${theme.palette.text.secondary} !important`,
		},
	},
	'& .Mui-disabled': {
		'-webkit-text-fill-color': `${theme.palette.text.secondary} !important`,
		'& .MuiOutlinedInput-notchedOutline': {
			border: '2px solid',
			borderColor: `rgba(0,0,0,0.32) !important`,
		},
	},
}));

export default MobileNumberInput;
