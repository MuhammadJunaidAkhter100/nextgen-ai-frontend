/* eslint-disable consistent-return */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import client from '../../../utils/axios';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Papper } from 'enl-components';
import { Stack, Grid, Alert, Collapse, Button } from '@mui/material';
import LinearProgress from '@mui/material/LinearProgress';
import { injectIntl } from 'react-intl';
import {
	QueryClient,
	QueryClientProvider,
	useQuery,
} from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { SelectBox, SearchInput } from '../../../components/common';
import { slicedSelectedTeamId } from '../../../redux/slices/teamIdSlice';
import RefreshIcon from '@mui/icons-material/Refresh';
import AgentsCard from './components/AgentsCard';
import CreateAgent from './components/CreateAgent';

// Initialize Query Client
const queryClient = new QueryClient();

const AgentWithProviders = () => (
	<QueryClientProvider client={queryClient}>
		<Agents />
	</QueryClientProvider>
);

function Agents(props) {
	const { intl } = props;
	const title = brand.name + ' - Agents';
	const description = brand.desc;
	const [filters, setFilters] = useState({
		search: '',
		type: '',
	});

	function useGetAgents() {
		const teamID = useSelector(slicedSelectedTeamId);

		const fetchAgents = async () => {
			try {
				const response = await client.get(`/api/agents/team/${teamID}`);
				const agents = response?.data?.agents || []
				const processedAgents = agents.map((agent) => ({
					...agent,
					active: agent.active ? 'True' : 'False',
				}));

				return processedAgents;
			} catch (error) {
				console.error('Error fetching agents:', error);
				throw error;
			}
		};

		return useQuery({
			queryKey: ['agents'],
			queryFn: fetchAgents,
			refetchOnWindowFocus: false,
			onError: (error) => {
				console.error('Query error:', error);
			},
		});
	}

	const {
		data: fetchedAgents = [],
		isError: isAgentsError,
		isLoading: isLoadingAgents,
		refetch: refetchAgents,
	} = useGetAgents();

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
			<Papper>
				<Stack direction={'row'} gap={2}>
					<SearchInput
						onChange={(e) =>
							setFilters((prev) => ({ ...prev, search: e.target.value }))
						}
						value={filters?.search}
						placeholder={'Search Agents'}
						size='small'
					/>
					<SelectBox
						onChange={(e) =>
							setFilters((prev) => ({ ...prev, type: e.target.value }))
						}
						value={filters.type}
						options={[{ value: 'All', label: 'All' }]}
						placeholder={'Search Call types'}
					/>
				</Stack>
				<Stack py={2.5} minHeight={4}>
					{isLoadingAgents ? (
						<LinearProgress />
					) : null}
					<Collapse in={isAgentsError}>
						<Alert
							severity="error"
							sx={{ fontSize: 16, ".MuiAlert-action": { mt: 0 } }}
							action={
								<Button
									color="inherit"
									startIcon={<RefreshIcon />}
									onClick={() => refetchAgents()}
								>
									Refetch
								</Button>
							}
						>
							Something went wrong!
						</Alert>
					</Collapse>
				</Stack>
				{/* Grid */}
				<Grid container spacing={2}>
					{/* Loop this */}
					{fetchedAgents?.map((item, i) => (
						<Grid key={i} item xs={12} md={6} lg={4}>
							<AgentsCard {...item} />
						</Grid>
					))}

					<Grid item xs={12} md={6} lg={4}>
						<CreateAgent />
					</Grid>
				</Grid>
			</Papper>
		</div>
	);
}

AgentWithProviders.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(AgentWithProviders);
