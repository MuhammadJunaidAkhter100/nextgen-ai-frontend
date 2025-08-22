import React, { useState, useEffect } from 'react';
import {
	Box,
	Button,
	FormControlLabel,
	FormControl,
	Grid,
	IconButton,
	Switch,
	TextField,
	Tooltip,
	Typography,
	CircularProgress,
	Snackbar, Alert
} from '@mui/material';
import axios from 'axios';
import GamilAuthDelModal from './Modal/GamilAuthDelModal';

const GmailAuth = ({authData, getEmailAuth, teamId}) => {

	const googleAuthData = authData?.filter((item) => item.type === 'GOOGLE_OAUTH')
	const [googleAuthToken, setGoogleAuthToken] = useState('');
	const [userEmail, setUserEmail] = useState('');
	const [openModal, setOpenModal] = useState(false);
	const [selectedID, setSelectedID] = useState('');

	const [openSuccessSnackbar, setOpenSuccessSnackbar] = useState(false);
	const [openErrorSnackbar, setOpenErrorSnackbar] = useState(false);

	const handleGoogleAuth = () => {
		const authUrl = `${process.env.googleAuthEndpoint}?client_id=${process.env.googleClientId}&redirect_uri=${process.env.googleRedirectUrl}&response_type=code&scope=email profile`;
		window.location.href = authUrl;
	};

	// Adding email connection:
	const addEmailInfo = async (emailAdd, authToken) => {
		const accessToken = localStorage.getItem('accessToken'); // Retrieve the access token
		if (!accessToken) {
			console.error('Access token is missing');
			setOpenErrorSnackbar(true); // Display an error notification if applicable
			return;
		}
		let myHeaders = new Headers();
		myHeaders.append('Content-Type', 'application/json');
		myHeaders.append('Authorization', `Bearer ${accessToken}`); // Add the Authorization header

		let raw = JSON.stringify({
			team_id: teamId,
			type: 'GOOGLE_OAUTH',
			email_address: emailAdd,
			smtp_host: null,
			smtp_port: null,
			auth_token: authToken
		});

		let requestOptions = {
			method: 'POST',
			headers: myHeaders,
			body: raw,
			redirect: 'follow'
		};

		const apiUrl = `${process.env.REACT_APP_FLASK_APP_URL}/api/email-connection/add`;

		await fetch(apiUrl, requestOptions)
			.then(response => {
				console.log(response.status);
				if (response.status === 201) {
					setOpenSuccessSnackbar(true); // Show success message
					// setOpenModal(false);
				} else {
					throw new Error('addEmailInfo failed');
				}
				getEmailAuth();
			})
			.catch(error => {
				console.error('Error:', error);
				setOpenErrorSnackbar(true); // Show error message
			});
	};

	// Fetching user info against auth token:
	const fetchUserInfo = async (token) => {
		try {
			const response = await axios.get(process.env.googleUserInfoEndpoint, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setUserEmail(response?.data?.email);
			console.log("fetching user info", response.data)
			await addEmailInfo(response.data.email, token);
		} catch (error) {
			console.error('Error fetching user info:', error);
		}
	};

	// Fetching auth token:
	const exchangeCodeForToken = async (code) => {
		try {
			const res = await axios.post(process.env.googleTokenEndpoint, {
				code,
				client_id: process.env.googleClientId,
				client_secret: process.env.googleClientSecretKey,
				redirect_uri: process.env.googleRedirectUrl,
				grant_type: 'authorization_code',
			});
			const { access_token } = res.data;
			setGoogleAuthToken(access_token);
			await fetchUserInfo(access_token);
			console.log('Access Token:', access_token);
		} catch (error) {
			console.error('Error exchanging code for token:', error);
		}
	};

	useEffect(() => {
		const urlParams = new URLSearchParams(window.location.search);
		const getCode = urlParams.get('code');
		if (getCode) {
			exchangeCodeForToken(getCode);
			window.history.replaceState({}, document.title, process.env.googleRedirectUrl);
		}
	}, []);

	return (
		<div>
			<Snackbar open={openSuccessSnackbar} autoHideDuration={6000} onClose={() => setOpenSuccessSnackbar(false)}>
				<Alert onClose={() => setOpenSuccessSnackbar(false)} severity="success" sx={{ width: '100%' }}>
					Email added successfully!
				</Alert>
			</Snackbar>

			<Snackbar open={openErrorSnackbar} autoHideDuration={6000} onClose={() => setOpenErrorSnackbar(false)}>
				<Alert onClose={() => setOpenErrorSnackbar(false)} severity="error" sx={{ width: '100%' }}>
					Error deleting item. Please try again.
				</Alert>
			</Snackbar>

			<Box>
				{googleAuthData?.length > 0 ? (
					googleAuthData.map(item => (
						<Box key={item.id} display="flex" alignItems="center" sx={{ marginTop: 2, marginBottom: 2 }}>
							<Typography variant="body1" color="textPrimary" sx={{ marginLeft: 3 }}>
								<i className="fa-solid fa-brands fa-google" />&nbsp;{item.email_address}
							</Typography>
							<Button
								variant="outlined"
								color="error"
								size="small"
								onClick={() => {
									setSelectedID(item.id);
									setOpenModal(true);
								}}
								sx={{ marginLeft: 2 }}
							>
								Delete
								<i className='fa fa-trash' />
							</Button>
						</Box>
					))

				) : (
					<Button
						type="submit"
						size="large"
						variant="outlined"
						color="error"
						sx={{ marginTop: '8px', marginLeft: '12px' }}
						onClick={handleGoogleAuth}
					>
						<i className="fa-brands fa-google" />&nbsp; Link Google
					</Button>
				)}

				{openModal && (
					<GamilAuthDelModal
						openModal={openModal}
						setOpenModal={setOpenModal}
						selectedID={selectedID}
						userEmail={userEmail}
						googleAuthToken={googleAuthToken}
						googleAuthData={googleAuthData}
						getEmailAuth={getEmailAuth}
						teamId={teamId}
					/>
				)}
			</Box>
		</div>
	);
};

export default GmailAuth;
