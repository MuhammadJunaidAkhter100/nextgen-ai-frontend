import React, { useState, useEffect } from 'react';
import client from '../../../../utils/axios';
import { Box, Button, Avatar, Typography, Stack, CircularProgress } from '@mui/material';
import CachedIcon from '@mui/icons-material/Cached';
import { useNavigate } from 'react-router-dom';
// import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import Person3Icon from '@mui/icons-material/Person3';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
// import AddBoxIcon from '@mui/icons-material/AddBox';
// import PersonAddIcon from '@mui/icons-material/PersonAdd';
// import LinkIcon from '@mui/icons-material/Link';
// import ExitToAppIcon from '@mui/icons-material/ExitToApp';

const Teams = () => {
	const [userTeams, setUserTeams] = useState([]);
	const [refetchTrigger, setRefetchTrigger] = useState(0);
	const [loading, setLoading] = useState(false);
	const [teamsError, setTeamsError] = useState(false);
	const navigate = useNavigate();
	const userId = localStorage.getItem('userID');

	const fetchUserTeams = async () => {
		setLoading(true);
		setTeamsError(false);
		try {
			const response = await client.get(`/api/team/user/${userId}`);
			setUserTeams(response?.data);
		} catch (error) {
			console.error('Error fetching teams:', error);
			setTeamsError(true);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchUserTeams();
	}, [refetchTrigger, userId]);

	const navigationHandle = () => {
		navigate('/app/team/settings');
	};

	if (loading) {
		return (
			<Stack justifyContent={'center'} alignItems={'center'} minHeight={120}>
				<CircularProgress />
			</Stack>
		)
	}

	return userTeams?.length ? userTeams.map((team, idx) => (
		<Button
			onClick={navigationHandle}
			size='large'
			variant='outlined'
			sx={{
				textAlign: 'left',
				display: 'flex',
				justifyContent: 'left',
				alignItems: 'left',
				backgroundColor: 'white',
				'&:hover': {
					backgroundColor: '#304FFE0D',
				},
			}}
		>
			<Box key={idx}>
				<Typography fontWeight={600} fontSize={32} color={'#304FFE'}>
					{team.name}
				</Typography>
				<Box sx={{ display: 'flex', alignItems: 'center' }}>
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						<Avatar
							sx={{
								marginBottom: '1px',
								backgroundColor: '#38D21F',
								width: 8,
								height: 8,
								color: '#38D21F',
							}}
						></Avatar>
						&nbsp;&nbsp;
						<Typography // need to figure this out? when is it ACTIVE vs. INACTIVE?
							fontWeight={400}
							fontSize={14}
							color={'#3F4A5D'}
						>
							Active
						</Typography>
					</Box>
					<Box
						sx={{
							display: 'flex',
							alignItems: 'center',
							marginLeft: '10px',
						}}
					>
						<LocalPhoneIcon
							sx={{
								marginBottom: '1px',
								backgroundColor: '#fff',
								width: 15,
								height: 17,
								color: '#0000008A',
							}}
						/>
						&nbsp;
						<Typography
							fontWeight={400}
							fontSize={14}
							color={'#3F4A5D'}
						>
							{team.phone}
						</Typography>
					</Box>
					<Box
						sx={{
							display: 'flex',
							alignItems: 'center',
							marginLeft: '10px',
						}}
					>
						<Person3Icon
							sx={{
								marginBottom: '1px',
								backgroundColor: '#fff',
								width: 15,
								height: 17,
								color: '#0000008A',
							}}
						/>
						&nbsp;
						<Typography
							fontWeight={400}
							fontSize={14}
							color={'#3F4A5D'}
						>
							2 Members
						</Typography>
					</Box>
					<Box
						sx={{
							display: 'flex',
							alignItems: 'center',
							marginLeft: '10px',
						}}
					>
						<SupportAgentIcon
							sx={{
								marginBottom: '1px',
								backgroundColor: '#fff',
								width: 15,
								height: 17,
								color: '#0000008A',
							}}
						/>
						&nbsp;
						<Typography
							fontWeight={400}
							fontSize={14}
							color={'#3F4A5D'}
						>
							Agents
						</Typography>
					</Box>
				</Box>
			</Box>
		</Button>
	)) : (
		<Stack justifyContent={'center'} alignItems={'center'} minHeight={120} gap={2}>
			<Typography variant='subtitle2'>
				No data founds
			</Typography>
			{teamsError ? (
				<Button
					variant='outlined'
					startIcon={<CachedIcon />}
					onClick={() => setRefetchTrigger(prev => prev + 1)}
				>
					Refresh
				</Button>
			) : null}
		</Stack>
	)
};

export default Teams;

// inactive code:
// <Typography fontWeight={400} fontSize={14} color={'#3F4A5D'}>
// 	Inactive
// </Typography>;
