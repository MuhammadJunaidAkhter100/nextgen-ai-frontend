/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { injectIntl } from 'react-intl';
import { Papper } from 'enl-components';
import { Stack, Typography, Button, Divider } from '@mui/material';
import { Add, CallOutlined, SimCardOutlined } from '@mui/icons-material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import Sider from './components/Sider';
import ActivityItem from './components/ActivityItem';
import ContactForm from './components/ContactForm';

const data = [
	{ id: 1, number: '+1 325 285 1557', name: 'Brandon Curtis' },
	{ id: 2, number: '+1 325 285 7678', name: 'Michael Dragomir' },
	{ id: 3, number: '+1 325 653 9345', name: 'Anthony Saldana' },
];
function Contacts(props) {
	const { intl } = props;
	const title = brand.name + ' - Agent Contacts';
	const description = brand.desc;
	const navigate = useNavigate();
	const [active, setActive] = useState(data[0]);
	const [openForm, setOpenForm] = useState(false);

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
			<Papper
				disablePadding
				sx={{ display: 'flex', boxShadow: 'none !important' }}
			>
				<Stack direction={'row'} sx={{ flexGrow: 1, width: '100%' }}>
					<Sider
						data={data}
						activeID={active?.id}
						handleActive={setActive}
						openForm={() => setOpenForm(true)}
					/>
					<Stack flexGrow={1} sx={{ minHeight: '600px' }}>
						<Stack direction={'row'} justifyContent={'space-between'}
							sx={{
								p: 3,
								borderBottom: 1,
								borderColor: 'divider',
							}}
						>
							<Stack gap={3.5}>
								<Typography variant='h6' sx={{ fontSize: 24, fontWeight: 500 }}>
									{active?.name}
								</Typography>
								<Stack gap={1}>
									<Typography variant='body2' sx={{
										color: 'text.secondary',
										display: 'flex',
										gap: 0.5,
										alignItems: 'center',
									}}>
										<CallOutlined sx={{ fontSize: 18 }} />
										{active?.number}
									</Typography>
									<Typography variant='body2' sx={{
										color: 'text.secondary',
										display: 'flex',
										gap: 0.5,
										alignItems: 'center',
									}}>
										<SimCardOutlined sx={{ fontSize: 18 }} />
										Verizon Wireless
									</Typography>
								</Stack>
							</Stack>
							<Stack gap={1} sx={{ flexGrow: 1, maxWidth: 140 }}>
								<Button fullWidth variant='outlined' startIcon={<EditOutlinedIcon />} onClick={() => setOpenForm('edit')}>Edit</Button>
								<Button fullWidth variant='outlined' startIcon={<StarBorderRoundedIcon />} color='warning'>Favorite</Button>
								<Button fullWidth variant='outlined' startIcon={<BlockRoundedIcon />} color='error'>Block</Button>
								<Button fullWidth variant='outlined' startIcon={<DeleteOutlineRoundedIcon />} color='error'>Delete</Button>
							</Stack>
						</Stack>
						<Stack
							direction={'row'}
							gap={3}
							alignItems='center'
							justifyContent={'space-between'}
							sx={{
								py: 2,
								px: 3,
							}}
						>
							<Typography variant='h6' sx={{ fontSize: 24, fontWeight: 500 }}>
								Timeline
							</Typography>
							<Button
								variant='contained'
								color='success'
								startIcon={<Add />}
							>
								Add Note
							</Button>
						</Stack>
						<Stack
							sx={{
								flexGrow: 1,
								height: 0,
								overflow: 'auto',
								pb: 3,
							}}
						>
							<ActivityItem number={active?.number} />
							<Divider />
							<ActivityItem number={active?.number} extra />
							<Divider />
						</Stack>
					</Stack>
				</Stack>
			</Papper>
			<ContactForm
				open={openForm}
				handleClose={() => setOpenForm(false)}
			/>
		</div>
	);
}

Contacts.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(Contacts);
