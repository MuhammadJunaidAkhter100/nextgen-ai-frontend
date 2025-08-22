import React, { useState, useEffect, useMemo } from 'react';
import { Papper } from 'enl-components';
import { Stack, Typography, Avatar, Box, Grid } from '@mui/material';
import { CallReceived } from '@mui/icons-material';
import CountCard from './CountCard';

const IncomingCallStats = ({ selectedTeamId }) => {
	const [incomingCallStats, setIncomingCallStats] = useState([]);

	useEffect(() => {
		const fetchIncomingCallStats = async () => {
			if (selectedTeamId) {
				try {
					// Get the token from localStorage or another source
					const token = localStorage.getItem('authToken'); // Replace with your method to get the token
					const response = await fetch(
						`${process.env.REACT_APP_FLASK_APP_URL}/api/call_stats/team/${selectedTeamId}`,
						{
							headers: {
								Authorization: `Bearer ${token}`, // Add the token to the Authorization header
							},
						}
					);

					if (!response.ok) {
						throw new Error(`HTTP error! status: ${response.status}`);
					}

					const data = await response.json();
					setIncomingCallStats(data);
				} catch (error) {
					console.error('Error fetching incoming call stats:', error);
				}
			}
		};

		fetchIncomingCallStats();
	}, [selectedTeamId]);

	const data = useMemo(
		() => [
			{
				count: incomingCallStats[0]
					? incomingCallStats[0].total_calls_today
					: null,
				title: 'Calls Today',
				icon: 'call',
			},
			{
				count: incomingCallStats[0]
					? incomingCallStats[0].total_calls_this_month
					: null,
				title: 'Calls This Month',
				icon: 'calendar',
			},
			{
				count: '0',
				title: 'Contacts',
				icon: 'contacts',
			},
			{
				count: '0',
				title: 'Queries answered',
				icon: 'time',
			},
			{
				count: '1',
				title: 'Minutes saved',
				icon: 'watch',
			},
			{
				count: incomingCallStats[0]
					? incomingCallStats[0].average_call_duration_minutes
					: null,
				title: 'Avg. Call duration',
				icon: 'timeline',
			},
		],
		[incomingCallStats]
	);

	return (
		<Papper disablePadding sx={{ minHeight: 'unset !important' }}>
			<Stack
				direction={'row'}
				alignItems={'center'}
				gap={3}
				justifyContent={'space-between'}
				sx={{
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
						<CallReceived fontSize='small' />
					</Avatar>
					<Typography variant='h5' fontWeight={600} fontSize={20}>
						Incoming Call Stats
					</Typography>
				</Stack>
			</Stack>
			<Box sx={{ p: 2 }}>
				<Grid container spacing={1.5}>
					{data?.map((item, i) => {
						return (
							<Grid key={i} item xs={12} sm={6} md={4} lg={3} xl={2}>
								<CountCard {...item} count={item.count || 0} filled={!i} />
							</Grid>
						);
					})}
				</Grid>
			</Box>
		</Papper>
	);
};

export default IncomingCallStats;
