/* eslint-disable consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Papper } from 'enl-components';
import { injectIntl } from 'react-intl';
import { Stack, Avatar, Typography, Button } from '@mui/material';
import { AccountTreeRounded } from '@mui/icons-material';
import {
	QueryClient,
	QueryClientProvider,
	useQuery,
} from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import TableWrapper from './components/TableWrapper';
import WorkflowTable from './components/WorkflowTable';

// dummy data
import { rows } from './data';

// Initialize Query Client
const queryClient = new QueryClient();

const AgentWorkflowsWithProviders = () => (
	<QueryClientProvider client={queryClient}>
		<AgentWorkflows />
	</QueryClientProvider>
);

function AgentWorkflows(props) {
	const { intl } = props;
	const title = `${brand.name} - Agent Cubes`;
	const description = brand.desc;
	const [workflows, setWorkflows] = useState([]);
	const [error, setError] = useState();
	const { agentid } = useParams();
	console.log(agentid, 'agentid early');

	const createNewWorkflow = async () => {
		try {
			const response = await fetch(
				`${process.env.REACT_APP_FLASK_APP_URL}/api/userflows/${agentid}/new`,
				{
					method: 'POST',
					mode: 'cors',
					headers: {
						'Content-Type': 'application/json',
					},
				}
			);
			if (!response.ok) throw Error('Failed to create workflow');
			queryClient.invalidateQueries(['workflows']);
		} catch (err) {
			console.error('Error creating workflow:', err);
			setError(err.message);
		}
	};

	function useGetWorkflows() {
		// console.log('get agents here');
		// console.log(fakeData);
		return useQuery({
			queryKey: ['workflows'],
			queryFn: async () => {
				console.log(agentid, 'agentid');
				try {
					const token = localStorage.getItem('accessToken'); // Retrieve the token
					const response = await fetch(
						process.env.REACT_APP_FLASK_APP_URL + '/api/userflows/' + agentid + '/all',
						{
							method: 'GET',
							mode: 'cors',
							headers: {
								'Content-Type': 'application/json',
								Authorization: `Bearer ${token}`, // Add the Authorization header with token
							},
						}
					);
					if (!response.ok) throw Error('Error Message');
					const listItem = await response.json();
					// console.log('inner listItem:');
					// console.log(listItem[0].agents);
					// for i in listItem[0].agents
					setWorkflows(listItem.flow);
					setError(null);
					// console.log('final listItem:');
					// console.log(listItem);
					return Promise.resolve(listItem.flow); // listItem
				} catch (theerror) {
					console.log(theerror);
				}

				// end real api call

				// await new Promise((resolve) => setTimeout(resolve, 1000)); //  fake api call
				// console.log('list:');
				// console.log(list);
				// return Promise.resolve(list); // listItem
			},
			refetchOnWindowFocus: false,
		});
	}

	const {
		data: fetchedWorkflows = [],
		isError: isLoadingWorkflowsError,
		isFetching: isFetchingWorkflows,
		isLoading: isLoadingWorkflows,
	} = useGetWorkflows();

	console.log(fetchedWorkflows, 'data from workflows');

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
				<Stack gap={4}>
					<Stack direction='row' alignItems='center' gap={1}>
						<Avatar
							sx={{
								backgroundColor: 'background.default',
								width: 44,
								height: 44,
								color: 'primary.main',
							}}
						>
							<AccountTreeRounded fontSize='small' />
						</Avatar>
						<Typography variant='h5' fontWeight={600} fontSize={20}>
							Search Cubes
						</Typography>

						<Button 
							variant="contained" 
							onClick={createNewWorkflow}
							sx={{ ml: 'auto' }}
						>
							Create Cube
						</Button>
					</Stack>

					{/* Inbound table */}
					<TableWrapper title='Inbound'>
						<WorkflowTable rows={fetchedWorkflows} />
					</TableWrapper>

					{/* Outbound table */}
					{/* <TableWrapper title="Outbound">
            <WorkflowTable rows={rows} />
          </TableWrapper> */}
				</Stack>
			</Papper>
		</div>
	);
}

AgentWorkflowsWithProviders.propTypes = {
	intl: PropTypes.object.isRequired,
};

export default injectIntl(AgentWorkflowsWithProviders);
