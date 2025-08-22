import React, { useState, useEffect } from 'react';
import client from '../../../utils/axios';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { injectIntl } from 'react-intl';
import { useForm } from 'react-hook-form';
import {
	Box,
	Button,
	Card,
	Stack,
	Avatar,
	Typography,
	CircularProgress,
} from '@mui/material';
import TextField from '@mui/material/TextField';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import EmailIcon from '@mui/icons-material/Email';
import { useSelector } from 'react-redux';
import EditIcon from '@mui/icons-material/Edit';
import { slicedSelectedTeamId } from '../../../redux/slices/teamIdSlice';
import LoadingButton from '@mui/lab/LoadingButton';

const TeamUsers = (props) => {
	const { intl } = props;
	const title = brand.name + ' - Team Users';
	const description = brand.desc;

	const {
		register,
		handleSubmit,
		reset,
		setError,
		formState: { errors },
	} = useForm({});

	const [teamMembers, setTeamMembers] = useState([]);
	const [loading, setLoading] = useState(false);
	const [inviteLoading, setInviteLoading] = useState(false);
	const teamId = useSelector(slicedSelectedTeamId);

	const fetchTeamUsers = async () => {
		setLoading(true);
		try {
			const response = await client.get(`/api/team/${teamId}/users`);
			setTeamMembers(response.data);
		} catch (error) {
			console.error('Network error:', error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (teamId) {
			fetchTeamUsers();
		}
	}, [teamId]);

	const inviteUserHandler = async (values) => {
		if (!teamId) {
			console.warn("No teamId provided. Cannot invite user.");
			return;
		}

		setInviteLoading(true);

		try {
			const response = await client.get(`/api/user/details/${values.email}`);
			const userID = response?.data?.id;

			if (!userID) {
				setError("email", {
					type: "server",
					message: `User with this email not found.`,
				});
				return;
			}

			const payload = {
				username: values.email,
				team_id: teamId,
				user_id: userID,
			};

			await client.post(`/api/user/add_to_team`, payload);
			fetchTeamUsers();
			reset();
		} catch (error) {
			const errorMessage = error?.response?.data || "An unexpected error occurred.";
			setError("email", {
				type: "server",
				message: errorMessage,
			});
		} finally {
			setInviteLoading(false);
		}
	};

	return (
		<div>
			<Helmet>
				<title>{title}</title>
				<meta name='description' content={description} />
				<meta property='og:title' content={title} />
				<meta property='og:description' content={description} />
				<meta property='twitter:title' content={title} />
				<meta property='twitter:description' content={description} />
			</Helmet>
			<Card
				sx={{
					padding: '15px',
					borderRadius: '0px',
					borderBottom: '1px solid #00000033',
				}}
			>
				<Stack
					direction={'row'}
					alignItems={'center'}
					justifyContent={'space-between'}
					gap={1}
				>
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						<Avatar
							sx={{
								backgroundColor: 'background.default',
								width: 44,
								height: 44,
								color: 'primary.main',
							}}
						>
							<PeopleAltIcon fontSize='small' />
						</Avatar>
						&nbsp;&nbsp;
						<Typography variant='h5' fontWeight={600} fontSize={20}>
							Users
						</Typography>
					</Box>
					<Button
						variant='outlined'
						sx={{ width: '175px' }}
						startIcon={<PersonAddIcon />}
					>
						INVITATIONS
					</Button>
				</Stack>
			</Card>
			<Card sx={{ padding: '15px', borderRadius: '0px' }}>
				<Stack spacing={1}>
					<Stack direction={'row'} alignItems={'center'} gap={1}>
						<Typography variant='subtitle1'>Team Members:</Typography>
						{loading ? <CircularProgress size={16} /> : null}
					</Stack>
					<Stack spacing={1} sx={{ px: 3 }}>
						{teamId ? (
							teamMembers?.map((user) => (
								<Stack
									direction={'row'}
									alignContent={'center'}
									justifyContent={'space-between'}
									key={user.id}
								>
									<Box
										sx={{
											display: 'flex',
											alignItems: 'center',
											gap: 1,
											flex: 1,
										}}
									>
										<EmailIcon sx={{ fontSize: '1.3rem', color: '#3F51B5' }} />
										<Typography variant='body2' sx={{ flex: 1 }}>
											{user?.username}
										</Typography>
									</Box>
									<Button
										size='small'
										variant='outlined'
										sx={{ lineHeight: 1, py: 0.5 }}
										startIcon={<EditIcon fontSize='small' />}
									>
										EDIT
									</Button>
								</Stack>
							))
						) : (
							<Typography variant='body2'>
								No team selected. Please select a team to view members.
							</Typography>
						)}
					</Stack>
				</Stack>
			</Card>

			<Card
				sx={{
					marginTop: '15px',
					padding: '15px',
					borderRadius: '0px',
					borderBottom: '1px solid #00000033',
				}}
			>
				<Stack gap={2}>
					<Stack gap={1}>
						<Box sx={{ display: 'flex', alignItems: 'center' }}>
							<Avatar
								sx={{
									backgroundColor: 'background.default',
									width: 44,
									height: 44,
									color: 'primary.main',
								}}
							>
								<PeopleAltIcon fontSize='small' />
							</Avatar>
							&nbsp;&nbsp;
							<Typography variant='h5' fontWeight={600} fontSize={20}>
								Team Details
							</Typography>
						</Box>
					</Stack>
				</Stack>
			</Card>
			<Card sx={{ padding: '15px', borderRadius: '0px' }}>
				<Typography variant='body2' mb={0.5}>
					Enter Email
				</Typography>

				<form onSubmit={handleSubmit(inviteUserHandler)} noValidate>
					<Stack
						direction={'row'}
						gap={1}
						sx={{
							alignItems: 'flex-start',
						}}
					>
						<TextField
							name='username'
							placeholder='Enter the email of the person you want to invite'
							fullWidth
							{...register("email", {
								required: "Email is required",
								pattern: {
									value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
									message: "Invalid email address",
								},
							})}
							error={!!errors.email}
							helperText={errors.email ? errors.email.message : ""}
						/>
						<LoadingButton type='submit' variant='contained' loading={inviteLoading}>
							ADD
						</LoadingButton>
					</Stack>
				</form>
			</Card>
		</div>
	);
};

TeamUsers.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(TeamUsers);
