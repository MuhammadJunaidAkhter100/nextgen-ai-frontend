import React from 'react';
import PropTypes from 'prop-types';
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Stack from '@mui/material/Stack';

const SelectBox = (props) => {
	const { onChange, value, options, label, fullWidth, size, placeholder } =
		props;

	return (
		<FormControl
			fullWidth={fullWidth}
			variant='outlined'
			sx={{ minWidth: 200 }}
			size={size || 'small'}
		>
			{label ? <InputLabel>{label}</InputLabel> : null}
			<Select
				value={value}
				onChange={onChange}
				label={label}
				MenuProps={{
					disableScrollLock: true,
				}}
				displayEmpty
				sx={{
					'.MuiSelect-select': {
						color: !value ? 'text.disable' : null,
					},
				}}
			>
				<MenuItem value=''>{placeholder}</MenuItem>
				{options?.length
					? options.map((item, i) => (
							<MenuItem key={i} value={item?.value}>
								<Stack direction={'row'} alignItems={'center'} gap={1}>
									{item?.code ? (
										<img
											loading='lazy'
											width='24'
											height='18'
											srcSet={`https://flagcdn.com/w40/${item?.code}.png 2x`}
											src={`https://flagcdn.com/w40/${item?.code}.png`}
											alt='flag'
										/>
									) : null}
									{item?.label}
								</Stack>
							</MenuItem>
					  ))
					: null}
			</Select>
		</FormControl>
	);
};

SelectBox.propTypes = {
	value: PropTypes.string,
	onChange: PropTypes.func.isRequired,
	options: PropTypes.array.isRequired,
	label: PropTypes.string,
	fullWidth: PropTypes.bool,
};

export default SelectBox;
