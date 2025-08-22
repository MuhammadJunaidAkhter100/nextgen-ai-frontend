import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Grid } from '@mui/material';
import { injectIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { slicedSelectedTeamId } from '../../../redux/slices/teamIdSlice';

import IncomingCallStats from './components/IncomingCallStats';
import CallsThisMonth from './components/CallsThisMonth';
import CallStateChart from './components/IncomingCallStatsGraph/CallStateChart';
import Agents from './components/Agents/Agents';
// import CallActivity from './components/CallActivity/CallActivity';
import TotalContacts from './components/TotalContacts/TotalContacts';
import RecentConversation from './components/RecentConversation/RecentConversation';

const Overview = (props) => {
	const { intl } = props;
	const title = brand.name + ' - Overview';
	const description = brand.desc;

	const selectedTeamId = useSelector(slicedSelectedTeamId);
	console.log('selectedTeamId:', selectedTeamId);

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
			<Grid container spacing={3}>
				<Grid item xs={12}>
					<IncomingCallStats selectedTeamId={selectedTeamId} />
				</Grid>
				<Grid item xs={12} lg={6}>
					<CallsThisMonth selectedTeamId={selectedTeamId} />
				</Grid>
				<Grid item xs={12} lg={6}>
					<CallStateChart />
				</Grid>
				<Grid item xs={12}>
					{/* <Agents selectedTeamId={selectedTeamId} /> */}
					<RecentConversation selectedTeamId={selectedTeamId} />
				</Grid>
				<Grid item xs={12}>
					{/* <CallActivity /> */}
				</Grid>
				<Grid item xs={12}>
					{/* <TotalContacts /> */}
				</Grid>

			</Grid>
		</div>
	);
};

Overview.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(Overview);
