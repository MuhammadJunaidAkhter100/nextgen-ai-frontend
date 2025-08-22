import React, { useState } from 'react';
import { Box, Button, Grid, TextField, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { slicedSelectedTeamId } from '../../../../redux/slices/teamIdSlice';

const TeamConfiguration = () => {

	const teamId = useSelector(slicedSelectedTeamId);
	const [formValues, setFormValues] = useState({
		twilio_account_sid: '',
		twilio_auth_token: '',
	});

	const fieldValuesHandler = (event) => {
		const { name, value } = event.target;
		setFormValues((prevValues) => ({
			...prevValues,
			[name]: value,
		}));
	};

	const formSubmitHandler = async (e) => {
		e.preventDefault();
		try {
			const formData = {
				...formValues,
				team_id: teamId,
			};

			const accessToken = localStorage.getItem('accessToken');
			const response = await fetch(
				process.env.REACT_APP_FLASK_APP_URL + '/api/team/twilio_credentials',
				{
					method: 'POST',
					mode: 'cors',
					headers: {
						'Content-Type': 'application/json',
						'ngrok-skip-browser-warning': 'true',
						Authorization: `Bearer ${accessToken}`
					},
					body: JSON.stringify(formData),
				}
			);
			if (response.ok) {
				console.log('Twilio credentials added to team');
				setFormValues({
					twilio_account_sid: '',
					twilio_auth_token: '',
				});
			} else {
				const errorData = await response.json();
				console.error('Error adding Twilio credentials:', errorData);
			}
		} catch (error) {
			console.log('error', error);
		}
	};

	return (
		<div>
			<Grid container spacing={2}>
				<Grid item xs={5}>
					<Box>
						<Typography fontSize={24} fontWeight={600} color={'#303134'}>
							Team Configuration
						</Typography>
						<Typography fontSize={14} fontWeight={400} color={'#717579'}>
							Configure your team settings
						</Typography>
					</Box>
				</Grid>
				<Grid item xs={7}>
					<Box>
						{/* <Typography
							fontSize={16}
							fontWeight={500}
							color={'#141515'}
							sx={{ mb: 1.5 }}
						>
							Enter Email
						</Typography> */}
						{/* <TextField
							inputProps={{ 'aria-label': 'Without label' }}
							label='Enter the email of the person you want to invite'
							fullWidth
							id='outlined-basic'
							variant='outlined'
						/> */}
						<Box component='form' onSubmit={formSubmitHandler}>
							<Typography sx={{ fontSize: '16px', fontWeight: 500 }}>
								Twilio SID
							</Typography>
							<TextField
								InputLabelProps={{
									style: { display: 'none' },
								}}
								name='twilio_account_sid'
								label=''
								fullWidth
								value={formValues.twilio_account_sid}
								onChange={fieldValuesHandler}
							/>
							<Typography
								sx={{ fontSize: '16px', fontWeight: 500, margin: '13px 0' }}
							>
								Twilio Authorization Token
							</Typography>
							<TextField
								name='twilio_auth_token'
								label=''
								fullWidth
								value={formValues.twilio_auth_token}
								onChange={fieldValuesHandler}
							/>
							<Button
								type='submit'
								size='large'
								variant='contained'
								sx={{ marginTop: '8px' }}
							>
								SAVE CHANGES
							</Button>&nbsp;

							{/* <Button
								type='submit'
								size='large'
								variant='contained'
								sx={{ marginTop: '8px' }}
								color="error"
							>
								link Google
							</Button> */}
						</Box>
						{/* <Box flexDirection={'row'} sx={{ mt: 1.5 }}>
							<Button variant='contained' sx={{ marginRight: '20px' }}>
								{' '}
								LOG IN
							</Button>
							<FormControlLabel
								sx={{ marginRight: '0px' }}
								control={<Switch defaultChecked />}
								label='Enable magic contact'
							/>
							<Tooltip title='Hello,'>
								<IconButton>
									<InfoOutlinedIcon />
								</IconButton>
							</Tooltip>
						</Box> */}
					</Box>
				</Grid>
			</Grid>
		</div>
	);
};

export default TeamConfiguration;
