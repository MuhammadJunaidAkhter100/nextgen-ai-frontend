import React from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { injectIntl } from 'react-intl';
import { Box, Button, Card, Stack, Avatar, Typography } from '@mui/material';

import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import LinkIcon from '@mui/icons-material/Link';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

import Teams from './components/teams';
import AddTeam from './components/AddTeam';

const TeamSelection = (props) => {
	const { intl } = props;
	const title = brand.name + ' - Agent Workflow Management';
	const description = brand.desc;
	const navigate = useNavigate();

	const navigationHandle = () => {
		navigate('/app/team/create');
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
			<Card sx={{ padding: '15px' }}>
				<Stack gap={2}>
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
								Your teams
							</Typography>
						</Box>

						{/* <Stack direction={'row'} gap={1}>
							<Button
								variant='outlined'
								sx={{ borderRadius: '4px', minWidth: '175px' }}
								startIcon={<PeopleAltIcon />}
							>
								TEAMS
							</Button>
							<Button
								variant='outlined'
								sx={{ borderRadius: '4px', minWidth: '175px' }}
								startIcon={<PersonAddIcon />}
							>
								INVITATIONS
							</Button>
							<Button
								variant='outlined'
								sx={{ borderRadius: '4px', minWidth: '175px' }}
								startIcon={<LinkIcon />}
							>
								REFERRAL
							</Button>
							<Button
								variant='outlined'
								color='error'
								sx={{ borderRadius: '4px', minWidth: '175px' }}
								startIcon={<ExitToAppIcon />}
							>
								EXIT
							</Button>
						</Stack> */}
					</Stack>
					<Teams />
					<Button
						onClick={navigationHandle}
						size='large'
						variant='outlined'
						sx={{
							backgroundColor: '#304FFE0D',
							'&:hover': {
								backgroundColor: '#304FFE33',
							},
						}}
					>
						<AddTeam />
					</Button>
				</Stack>
			</Card>
		</div>
	);
};

TeamSelection.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(TeamSelection);
