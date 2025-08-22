/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable no-tabs */
/* eslint-disable indent */
import React, { useState } from 'react';
import Modal from '@mui/material/Modal';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import {
	Stack,
	Typography,
	Avatar,
	Box,
	Button,
	TextField,
	FormControlLabel,
	Switch,
	Grid,
} from '@mui/material';

import dayjs from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';

const style = {
	position: 'absolute',
	top: '50%',
	left: '50%',
	transform: 'translate(-50%, -50%)',
	width: 600,
	bgcolor: '#fff',
	border: '1px solid #00000033',
	boxShadow: 24,
};

const today = dayjs(); // Gets the current date
const nineAM = today.set('hour', 9).startOf('hour');
const fivePM = today.set('hour', 17).startOf('hour');

const AddAvailabilitySlots = ({ openCloseModal, open }) => {
	const [availabilitySlots, setAvailabilitySlots] = useState({
		Monday: { startTime: nineAM, endTime: fivePM },
		Tuesday: { startTime: nineAM, endTime: fivePM },
		Wednesday: { startTime: nineAM, endTime: fivePM },
		Thursday: { startTime: nineAM, endTime: fivePM },
		Friday: { startTime: nineAM, endTime: fivePM },
	});
	const [toggleDay, setToggleDay] = useState({
		Monday: { toggle: false },
		Tuesday: { toggle: false },
		Wednesday: { toggle: false },
		Thursday: { toggle: false },
		Friday: { toggle: false },
	});

	const handleStartTimeChange = (day, newValue) => {
		setAvailabilitySlots({
			...availabilitySlots,
			[day]: { ...availabilitySlots[day], startTime: newValue },
		});
	};

	const handleEndTimeChange = (day, newValue) => {
		setAvailabilitySlots({
			...availabilitySlots,
			[day]: { ...availabilitySlots[day], endTime: newValue },
		});
	};

	const toggleDayHandler = (day, prev) => {
		setToggleDay((prevState) => ({
			...prevState,
			[day]: { toggle: !prevState[day].toggle },
		}));
	};
	return (
		<div>
			<div>
				<Modal
					open={open}
					onClose={openCloseModal}
					aria-labelledby='modal-modal-title'
					aria-describedby='modal-modal-description'
				>
					<Box sx={style}>
						<Box
							sx={{
								display: 'flex',
								justifyContent: 'space-between',
								alignItems: 'center',
								borderBottom: 1,
								borderColor: 'divider',
								p: 3,
							}}
						>
							<Stack direction={'row'} alignItems={'center'} gap={1}>
								<Avatar
									sx={{
										backgroundColor: 'background.default',
										width: 44,
										height: 44,
										color: 'primary.main',
									}}
								>
									<AccessTimeIcon fontSize='small' />
								</Avatar>
								<Typography variant='h5' fontWeight={600} fontSize={20}>
									Calendar
								</Typography>
							</Stack>
							<Button color='info' variant='outlined'>
								SAVE
							</Button>
						</Box>

						<Box sx={{ padding: '10px 20px' }}>
							<Typography
								fontSize={16}
								fontWeight={500}
								color={'#141515'}
								sx={{ mt: 1, mb: 1 }}
							>
								Name
							</Typography>
							<TextField
								inputProps={{ 'aria-label': 'Without label' }}
								type='text'
								placeholder='Enter the name of your availability slot'
								fullWidth
								id='outlined-basic'
								variant='outlined'
							/>

							<Grid container sx={{ mt: 1.5 }}>
								<Grid item xs={4}>
									<Box flexDirection={'row'}>
										<FormControlLabel
											sx={{
												marginRight: '0px',
												'& .MuiFormControlLabel-label': {
													fontWeight: 'bold',
												},
											}}
											control={<Switch defaultChecked />}
											label='Monday'
											onChange={() => {
												toggleDayHandler('Monday');
											}}
										/>
									</Box>
								</Grid>
								{toggleDay.Monday.toggle ? (
									<Grid item xs={8}>
										<Box flexDirection={'row'}>
											<LocalizationProvider dateAdapter={AdapterDayjs}>
												<Box sx={{ display: 'flex', alignItems: 'center' }}>
													<TimePicker
														value={availabilitySlots.Monday.startTime}
														onChange={(newValue) =>
															handleStartTimeChange('Monday', newValue)
														}
														disabled
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
													<Typography sx={{ mx: 2 }}>-</Typography>
													<TimePicker
														value={availabilitySlots.Monday.endTime}
														onChange={(newValue) =>
															handleEndTimeChange('Monday', newValue)
														}
														disabled
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
												</Box>
											</LocalizationProvider>
										</Box>
									</Grid>
								) : (
									<Grid item xs={8}>
										<Box flexDirection={'row'}>
											<LocalizationProvider dateAdapter={AdapterDayjs}>
												<Box sx={{ display: 'flex', alignItems: 'center' }}>
													<TimePicker
														value={availabilitySlots.Monday.startTime}
														onChange={(newValue) =>
															handleStartTimeChange('Monday', newValue)
														}
														disablePast
														minTime={nineAM}
														maxTime={fivePM}
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
													<Typography sx={{ mx: 2 }}>-</Typography>
													<TimePicker
														value={availabilitySlots.Monday.endTime}
														onChange={(newValue) =>
															handleEndTimeChange('Monday', newValue)
														}
														disablePast
														maxTime={fivePM}
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
												</Box>
											</LocalizationProvider>
										</Box>
									</Grid>
								)}
							</Grid>
							<Grid container sx={{ mt: 1.5 }}>
								<Grid item xs={4}>
									<Box flexDirection={'row'}>
										<FormControlLabel
											sx={{
												marginRight: '0px',
												'& .MuiFormControlLabel-label': {
													fontWeight: 'bold',
												},
											}}
											control={<Switch defaultChecked />}
											label='Tuesday'
											onChange={() => {
												toggleDayHandler('Tuesday');
											}}
										/>
									</Box>
								</Grid>
								{toggleDay.Tuesday.toggle ? (
									<Grid item xs={8}>
										<Box flexDirection={'row'}>
											<LocalizationProvider dateAdapter={AdapterDayjs}>
												<Box sx={{ display: 'flex', alignItems: 'center' }}>
													<TimePicker
														value={availabilitySlots.Tuesday.startTime}
														onChange={(newValue) =>
															handleStartTimeChange('Tuesday', newValue)
														}
														disabled
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
													<Typography sx={{ mx: 2 }}>-</Typography>
													<TimePicker
														value={availabilitySlots.Tuesday.endTime}
														onChange={(newValue) =>
															handleEndTimeChange('Tuesday', newValue)
														}
														disabled
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
												</Box>
											</LocalizationProvider>
										</Box>
									</Grid>
								) : (
									<Grid item xs={8}>
										<Box flexDirection={'row'}>
											<LocalizationProvider dateAdapter={AdapterDayjs}>
												<Box sx={{ display: 'flex', alignItems: 'center' }}>
													<TimePicker
														value={availabilitySlots.Tuesday.startTime}
														onChange={(newValue) =>
															handleStartTimeChange('Tuesday', newValue)
														}
														disablePast
														minTime={nineAM}
														maxTime={fivePM}
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
													<Typography sx={{ mx: 2 }}>-</Typography>
													<TimePicker
														value={availabilitySlots.Tuesday.endTime}
														onChange={(newValue) =>
															handleEndTimeChange('Tuesday', newValue)
														}
														disablePast
														maxTime={fivePM}
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
												</Box>
											</LocalizationProvider>
										</Box>
									</Grid>
								)}
							</Grid>

							<Grid container sx={{ mt: 1.5 }}>
								<Grid item xs={4}>
									<Box flexDirection={'row'}>
										<FormControlLabel
											sx={{
												marginRight: '0px',
												'& .MuiFormControlLabel-label': {
													fontWeight: 'bold',
												},
											}}
											control={<Switch defaultChecked />}
											label='Wednesday'
											onChange={() => {
												toggleDayHandler('Wednesday');
											}}
										/>
									</Box>
								</Grid>
								{toggleDay.Wednesday.toggle ? (
									<Grid item xs={8}>
										<Box flexDirection={'row'}>
											<LocalizationProvider dateAdapter={AdapterDayjs}>
												<Box sx={{ display: 'flex', alignItems: 'center' }}>
													<TimePicker
														value={availabilitySlots.Wednesday.startTime}
														onChange={(newValue) =>
															handleStartTimeChange('Wednesday', newValue)
														}
														disabled
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
													<Typography sx={{ mx: 2 }}>-</Typography>
													<TimePicker
														value={availabilitySlots.Wednesday.endTime}
														onChange={(newValue) =>
															handleEndTimeChange('Wednesday', newValue)
														}
														disabled
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
												</Box>
											</LocalizationProvider>
										</Box>
									</Grid>
								) : (
									<Grid item xs={8}>
										<Box flexDirection={'row'}>
											<LocalizationProvider dateAdapter={AdapterDayjs}>
												<Box sx={{ display: 'flex', alignItems: 'center' }}>
													<TimePicker
														value={availabilitySlots.Wednesday.startTime}
														onChange={(newValue) =>
															handleStartTimeChange('Wednesday', newValue)
														}
														disablePast
														minTime={nineAM}
														maxTime={fivePM}
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
													<Typography sx={{ mx: 2 }}>-</Typography>
													<TimePicker
														value={availabilitySlots.Wednesday.endTime}
														onChange={(newValue) =>
															handleEndTimeChange('Wednesday', newValue)
														}
														disablePast
														maxTime={fivePM}
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
												</Box>
											</LocalizationProvider>
										</Box>
									</Grid>
								)}
							</Grid>

							<Grid container sx={{ mt: 1.5 }}>
								<Grid item xs={4}>
									<Box flexDirection={'row'}>
										<FormControlLabel
											sx={{
												marginRight: '0px',
												'& .MuiFormControlLabel-label': {
													fontWeight: 'bold',
												},
											}}
											control={<Switch defaultChecked />}
											label='Thursday'
											onChange={() => {
												toggleDayHandler('Thursday');
											}}
										/>
									</Box>
								</Grid>
								{toggleDay.Thursday.toggle ? (
									<Grid item xs={8}>
										<Box flexDirection={'row'}>
											<LocalizationProvider dateAdapter={AdapterDayjs}>
												<Box sx={{ display: 'flex', alignItems: 'center' }}>
													<TimePicker
														value={availabilitySlots.Thursday.startTime}
														onChange={(newValue) =>
															handleStartTimeChange('Thursday', newValue)
														}
														disabled
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
													<Typography sx={{ mx: 2 }}>-</Typography>
													<TimePicker
														value={availabilitySlots.Thursday.endTime}
														onChange={(newValue) =>
															handleEndTimeChange('Thursday', newValue)
														}
														disabled
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
												</Box>
											</LocalizationProvider>
										</Box>
									</Grid>
								) : (
									<Grid item xs={8}>
										<Box flexDirection={'row'}>
											<LocalizationProvider dateAdapter={AdapterDayjs}>
												<Box sx={{ display: 'flex', alignItems: 'center' }}>
													<TimePicker
														value={availabilitySlots.Thursday.startTime}
														onChange={(newValue) =>
															handleStartTimeChange('Thursday', newValue)
														}
														disablePast
														minTime={nineAM}
														maxTime={fivePM}
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
													<Typography sx={{ mx: 2 }}>-</Typography>
													<TimePicker
														value={availabilitySlots.Thursday.endTime}
														onChange={(newValue) =>
															handleEndTimeChange('Thursday', newValue)
														}
														disablePast
														maxTime={fivePM}
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
												</Box>
											</LocalizationProvider>
										</Box>
									</Grid>
								)}
							</Grid>

							<Grid container sx={{ mt: 1.5 }}>
								<Grid item xs={4}>
									<Box flexDirection={'row'}>
										<FormControlLabel
											sx={{
												marginRight: '0px',
												'& .MuiFormControlLabel-label': {
													fontWeight: 'bold',
												},
											}}
											control={<Switch defaultChecked />}
											label='Friday'
											onChange={() => {
												toggleDayHandler('Friday');
											}}
										/>
									</Box>
								</Grid>
								{toggleDay.Friday.toggle ? (
									<Grid item xs={8}>
										<Box flexDirection={'row'}>
											<LocalizationProvider dateAdapter={AdapterDayjs}>
												<Box sx={{ display: 'flex', alignItems: 'center' }}>
													<TimePicker
														value={availabilitySlots.Friday.startTime}
														onChange={(newValue) =>
															handleStartTimeChange('Friday', newValue)
														}
														disabled
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
													<Typography sx={{ mx: 2 }}>-</Typography>
													<TimePicker
														value={availabilitySlots.Friday.endTime}
														onChange={(newValue) =>
															handleEndTimeChange('Friday', newValue)
														}
														disabled
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
												</Box>
											</LocalizationProvider>
										</Box>
									</Grid>
								) : (
									<Grid item xs={8}>
										<Box flexDirection={'row'}>
											<LocalizationProvider dateAdapter={AdapterDayjs}>
												<Box sx={{ display: 'flex', alignItems: 'center' }}>
													<TimePicker
														value={availabilitySlots.Friday.startTime}
														onChange={(newValue) =>
															handleStartTimeChange('Friday', newValue)
														}
														disablePast
														minTime={nineAM}
														maxTime={fivePM}
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
													<Typography sx={{ mx: 2 }}>-</Typography>
													<TimePicker
														value={availabilitySlots.Friday.endTime}
														onChange={(newValue) =>
															handleEndTimeChange('Friday', newValue)
														}
														disablePast
														maxTime={fivePM}
														slotProps={{
															textField: (params) => (
																<TextField
																	{...params}
																	sx={{
																		'& .MuiInputBase-input': {
																			color: '#00000099',
																		},
																		'& .MuiInputLabel-root': {
																			color: '#00000099',
																		},
																	}}
																/>
															),
														}}
													/>
												</Box>
											</LocalizationProvider>
										</Box>
									</Grid>
								)}
							</Grid>
						</Box>
					</Box>
				</Modal>
			</div>
		</div>
	);
};

export default AddAvailabilitySlots;
