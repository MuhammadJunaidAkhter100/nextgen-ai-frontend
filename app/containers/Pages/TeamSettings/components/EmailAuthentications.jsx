import React, { useState, useEffect } from 'react';
import { Grid, Box, CircularProgress } from '@mui/material';
// childern components

import axios from 'axios';
import { useSelector } from 'react-redux';
import GmailAuth from './GmailAuth/GmailAuth';
import OutlookAuth from './OutlookAuth/OutlookAuth';
import SmtpAuth from './SmtpAuth/SmtpAuth';
import Twilio from './Twilio/TwilioAuth';
// integration

import { slicedSelectedTeamId } from '../../../../redux/slices/teamIdSlice';

const EmailAuthentications = () => {
	const teamId = useSelector(slicedSelectedTeamId);
	const [loading, setLoading] = useState(false);
	const [authData, setAuthData] = useState([]);

	const getEmailAuth = async () => {
		setLoading(true);
		// todo: add dynamic id here
		// todo: pass the dynamic team id here,
		try {
			const accessToken = localStorage.getItem('accessToken');
			const response = await axios.get(
				`${process.env.REACT_APP_FLASK_APP_URL}/api/email-connection/team/${teamId}`,
				{
					headers: {
						Authorization: `Bearer ${accessToken}`
					}
				}
			);
			setAuthData(response?.data);
		} catch (error) {
			console.error('Error fetching data:', error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		getEmailAuth();
	}, []);

	return (
		<div>
			<Grid container spacing={2}>
				{/* For loading */}
				{
					loading === true ? (
						<Box display="flex" alignItems="center" sx={{ height: '20px', marginTop: 2, marginLeft: 3 }}>
							<CircularProgress />
						</Box>
					) : (
						<>
							<GmailAuth authData={authData} getEmailAuth={getEmailAuth} teamId={teamId} />
							<OutlookAuth authData={authData} />
							<SmtpAuth authData={authData} getEmailAuth={getEmailAuth} teamId={teamId} />
							<Twilio authData={authData} getEmailAuth={getEmailAuth} teamId={teamId} />
						</>
					)
				}

			</Grid>
		</div>
	);
};

export default EmailAuthentications;
