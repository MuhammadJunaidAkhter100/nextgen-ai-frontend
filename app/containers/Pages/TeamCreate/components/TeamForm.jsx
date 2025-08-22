import React, { useState, useCallback, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
	Box,
	TextField,
	Typography,
	FormControl,
	Select,
	InputLabel,
	Grid,
	MenuItem,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
	Button,
} from '@mui/material';
import { setTeamId } from '../../../../redux/slices/teamIdSlice';
import LoadingButton from '@mui/lab/LoadingButton';

const initialFormValues = {
	name: '',
	description: '',
	industry: '',
	lead_source: '',
	address: '',
	city: '',
	state: '',
	zipcode: '',
	phone: '',
	country: '',
};

const TeamForm = () => {
	const [formValues, setFormValues] = useState(initialFormValues);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [createdTeamName, setCreatedTeamName] = useState('');
	const [loading, setLoading] = useState(false);

	const dispatch = useDispatch();
	const navigate = useNavigate();

	const fieldValuesHandler = useCallback((event) => {
		const { name, value } = event.target;
		setFormValues((prevValues) => ({
			...prevValues,
			[name]: value,
		}));
	}, []);

	const formSubmitHandler = useCallback(
		async (e) => {
			e.preventDefault();
			try {
				setLoading(true);
				const userID = localStorage.getItem('userID');
				const trimmedFormValues = Object.fromEntries(
					Object.entries(formValues).map(([key, value]) => {
						const words = value.split(' ');
						words[words.length - 1] = words[words.length - 1].trim();
						return [key, words.join(' ').trim()];
					})
				);
				const formData = { ...trimmedFormValues, username: userID, user_id: userID };
				const token = localStorage.getItem('accessToken'); // Retrieve the token
				const response = await fetch(
					process.env.REACT_APP_FLASK_APP_URL + '/api/team',
					{
						method: 'POST',
						mode: 'cors',
						headers: {
							'Content-Type': 'application/json',
							'ngrok-skip-browser-warning': 'true',
							Authorization: `Bearer ${token}`, // Add token in the Authorization header
						},
						body: JSON.stringify(formData),
					}
				);

				if (response.ok) {
					const { id: slicedTeamId } = await response.json();
					setIsModalOpen(true);
					setCreatedTeamName(trimmedFormValues.name);
					setFormValues(initialFormValues);
					dispatch(setTeamId(slicedTeamId));
				} else {
					const errorData = await response.json();
					console.error('Error creating team:', errorData);
				}
			} catch (error) {
				console.log('Network error:', error);
			} finally {
				setLoading(false);
			}
		},
		[formValues, dispatch]
	);

	const handleInviteUsers = useCallback(() => {
		navigate('/app/team/users');
	}, [navigate]);

	const handleGoToDashboard = useCallback(() => {
		navigate('/app/team');
	}, [navigate]);

	const handleKeyDown = useCallback((event) => {
		if (event.key === 'Enter') {
			event.preventDefault();
		}
	}, []);

	return (
		<Box
			component='form'
			onSubmit={formSubmitHandler}
			onKeyDown={handleKeyDown}
		>
			<FormControl fullWidth>
				<Typography
					sx={{ fontSize: '16px', fontWeight: 500, marginBottom: '13px' }}
				>
					Team / Business Name
				</Typography>
				<TextField
					name='name'
					label='Team / Business Name'
					value={formValues.name}
					onChange={fieldValuesHandler}
				/>
			</FormControl>
			<FormControl fullWidth>
				<Typography
					sx={{ fontSize: '16px', fontWeight: 500, margin: '13px 0' }}
				>
					Team Description
				</Typography>
				<TextField
					name='description'
					label='Team Description'
					value={formValues.description}
					onChange={fieldValuesHandler}
				/>
			</FormControl>
			<FormControl fullWidth>
				<Typography
					sx={{ fontSize: '16px', fontWeight: 500, margin: '13px 0' }}
				>
					What industry are you in?
				</Typography>
				<TextField
					name='industry'
					label='What industry are you in?'
					value={formValues.industry}
					onChange={fieldValuesHandler}
				/>
			</FormControl>
			<FormControl fullWidth>
				<Typography
					sx={{ fontSize: '16px', fontWeight: 500, margin: '13px 0' }}
				>
					How did you hear about us?
				</Typography>
				<InputLabel
					id='hear-about-us-label'
					sx={{
						position: 'absolute',
						top: '50px',
					}}
				>
					How did you hear about us?
				</InputLabel>
				<Select
					name='lead_source'
					labelId='hear-about-us-label'
					id='hear-about-us'
					value={formValues.lead_source}
					onChange={fieldValuesHandler}
					label='how did you hear about us?'
				>
					<MenuItem value='internet'>Internet</MenuItem>
					<MenuItem value='friend'>Friend</MenuItem>
				</Select>
			</FormControl>
			<FormControl fullWidth>
				<Typography
					sx={{ fontSize: '16px', fontWeight: 500, margin: '13px 0' }}
				>
					Address
				</Typography>
				<TextField
					name='address'
					label='address'
					value={formValues.address}
					onChange={fieldValuesHandler}
				/>
			</FormControl>
			<Box sx={{ display: 'flex' }}>
				<Grid container spacing={2}>
					<Grid item xs={6} sx={{ marginTop: '16px' }}>
						<TextField
							name='city'
							label='City'
							fullWidth
							value={formValues.city}
							onChange={fieldValuesHandler}
						></TextField>
					</Grid>
					<Grid item xs={6} sx={{ marginTop: '16px' }}>
						<TextField
							name='state'
							label='State / Province'
							fullWidth
							value={formValues.state}
							onChange={fieldValuesHandler}
						></TextField>
					</Grid>
					<Grid item xs={6}>
						<TextField
							name='zipcode'
							label='Zip Code'
							fullWidth
							value={formValues.zipcode}
							onChange={fieldValuesHandler}
						></TextField>
					</Grid>
					<Grid item xs={6}>
						<TextField
							name='country'
							label='Country'
							fullWidth
							value={formValues.country}
							onChange={fieldValuesHandler}
						></TextField>
					</Grid>
					<Grid item xs={6}>
						<TextField
							name='phone'
							label='Phone'
							fullWidth
							value={formValues.phone}
							onChange={fieldValuesHandler}
						></TextField>
					</Grid>
				</Grid>
			</Box>
			<Box sx={{ paddingTop: '24px', display: 'flex', alignItems: 'center' }}>
				<LoadingButton type='submit' variant='contained' size='large' loading={loading}>
					CREATE TEAM
				</LoadingButton>
				<Typography
					sx={{ marginLeft: '16px' }}
					fontSize={16}
					fontWeight={400}
					color={'#00000099'}
				>
					By click the above button you are agree to our terms of services and
					privacy policy. You You also agree to receive emails from us.{' '}
				</Typography>
			</Box>
			<Dialog open={isModalOpen} aria-describedby='alert-dialog-description'>
				<DialogContent>
					<DialogContentText id='alert-dialog-description'>
						{`Successfully created ${createdTeamName}!`}
					</DialogContentText>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleInviteUsers}>
						{`Invite users to ${createdTeamName}`}
					</Button>
					<Button onClick={handleGoToDashboard} autoFocus>
						{`Go to ${createdTeamName} dashboard`}
					</Button>
				</DialogActions>
			</Dialog>
		</Box>
	);
};

export default React.memo(TeamForm);
