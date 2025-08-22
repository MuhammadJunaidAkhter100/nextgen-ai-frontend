import React, { useState, useEffect, useCallback } from 'react';
import { Papper } from 'enl-components';
import {
	Stack,
	Typography,
	Avatar,
	Box,
	Divider,
	Button,
	CircularProgress,
} from '@mui/material';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import CallReceivedIcon from '@mui/icons-material/CallReceived';
import { ArrowForward } from '@mui/icons-material';
import { dateFormatter } from '../../../dateformatter';

const RecentConversation = ({ selectedTeamId }) => {
	const [recentConversations, setRecentConversations] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);

	const fetchConversations = useCallback(async () => {
		if (!selectedTeamId) return;

		setIsLoading(true);
		setError(null);

		try {
			// Get the token from localStorage or another source
			const token = localStorage.getItem('authToken'); // Replace with your method to get the token
			const response = await fetch(
				`${process.env.REACT_APP_FLASK_APP_URL}/api/call_logs/team/${selectedTeamId}`,
				{
					headers: {
						Authorization: `Bearer ${token}`, // Add the token to the Authorization header
					},
				}
			);

			if (!response.ok) {
				throw new Error('Failed to fetch conversations');
			}

			const data = await response.json();
			setRecentConversations(data);
		} catch (err) {
			setError(err.message);
		} finally {
			setIsLoading(false);
		}
	}, [selectedTeamId]);

	useEffect(() => {
		fetchConversations();
	}, [fetchConversations]);

	return (
		<Papper
			disablePadding
			sx={{ minHeight: 'unset !important', marginTop: '25px' }}
		>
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
						<CallOutlinedIcon fontSize='small' />
					</Avatar>
					<Typography variant='h5' fontWeight={600} fontSize={20}>
						Recent Conversation
					</Typography>
				</Stack>
			</Stack>
			<Box>
				{isLoading ? (
					<CircularProgress />
				) : error ? (
					<Typography color='error'>{error}</Typography>
				) : recentConversations.length > 0 ? (
					recentConversations.map((item, index) => (
						<React.Fragment key={index}>
							{item.call_logs
								?.sort(
									(a, b) => new Date(b.date_stamp) - new Date(a.date_stamp)
								)
								.map((log, idx) => (
									<React.Fragment key={idx}>
										<Stack
											direction={'row'}
											alignItems={'center'}
											gap={1}
											sx={{ py: 2, px: 4 }}
										>
											<CallOutlinedIcon sx={{ color: 'primary.main' }} />
											<Typography fontWeight={400} fontSize={20} lineHeight={1}>
												{log.from_number}
											</Typography>
											<Stack
												direction={'row'}
												alignItems={'center'}
												fontWeight={400}
												fontSize={13}
												color={'text.secondary'}
												marginLeft={1}
											>
												<CallReceivedIcon
													sx={{ fontSize: 15, marginRight: 0.5 }}
												/>
												{dateFormatter(log.date_stamp)}
											</Stack>
										</Stack>
										<Divider />
									</React.Fragment>
								))}
						</React.Fragment>
					))
				) : (
					<Typography sx={{ p: 2 }}>No recent conversations found.</Typography>
				)}
				<Stack
					direction={'row'}
					alignItems={'center'}
					gap={1}
					sx={{ py: 1, px: 3 }}
				>
					<Button size='large' endIcon={<ArrowForward />}>
						See more...
					</Button>
				</Stack>
			</Box>
		</Papper>
	);
};

export default RecentConversation;
