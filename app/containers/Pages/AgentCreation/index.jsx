/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
	QueryClient,
	QueryClientProvider,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query';
import {
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
	Button,
} from '@mui/material';
import { useSelector } from 'react-redux';
import { slicedSelectedTeamId } from '../../../redux/slices/teamIdSlice';
import 'enl-styles/vendors/slick-carousel/slick-carousel.css';
import 'enl-styles/vendors/slick-carousel/slick.css';
import 'enl-styles/vendors/slick-carousel/slick-theme.css';
import AgentForm from './components/form';

// Initialize Query Client
const queryClient = new QueryClient();

const ExampleWithProviders = () => (
	<QueryClientProvider client={queryClient}>
		<AgentCreation />
	</QueryClientProvider>
);

function useCreateAgent() {
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	const teamId = useSelector(slicedSelectedTeamId);
	return useMutation({
		mutationFn: async (user) => {
			// send api update request here
			let userID = localStorage.getItem('userID');
			user.user_id = userID;
			user.team_id = teamId;
			try {
				const token = localStorage.getItem('accessToken'); // Retrieve the token

				const response = await fetch(
					process.env.REACT_APP_FLASK_APP_URL + '/api/agent',
					{
						method: 'POST',
						mode: 'cors',
						headers: {
							'Content-Type': 'application/json',
							Authorization: `Bearer ${token}`, // Add token in the Authorization header
						},
						body: JSON.stringify(user),
					}
				);
				if (!response.ok) throw Error('Error Message');
				const listItem = await response.json();
				return Promise.resolve();
			} catch (theerror) {
				console.log(theerror);
			}
		},
		onSuccess: () => {
			navigate('/app/agents');
		},
		// client side optimistic update
		onMutate: (newAgentInfo) => {
			queryClient.setQueryData(['agents'], (prevAgents) => [
				// ...prevAgents,
				{
					...newAgentInfo,
					id: (Math.random() + 1).toString(36).substring(7),
				},
			]);
		},
		// onSettled: () => queryClient.invalidateQueries({ queryKey: ['agents'] }), //refetch agents after mutation, disabled for demo
	});
}

function useUpdateAgent() {
	const qClient = useQueryClient();
	const navigate = useNavigate();
	return useMutation({
		mutationFn: async (user) => {
			console.log('mutation!');
			let userID = localStorage.getItem('userID');
			user.user_id = userID;
			user.agent_id = user.id;

			try {
				const token = localStorage.getItem('accessToken'); // Retrieve the token
				const response = await fetch(
					`${process.env.REACT_APP_FLASK_APP_URL}/api/agent`,
					{
						method: 'PUT',
						mode: 'cors',
						headers: {
							'Content-Type': 'application/json',
							Authorization: `Bearer ${token}`, // Add token in the Authorization header
						},
						body: JSON.stringify(user),
					}
				);
				if (!response.ok) throw Error('Error Message');
				await response.json();
				return Promise.resolve();
			} catch (error) {
				console.error(error);
			}
		},
		onSuccess: () => {
			navigate('/app/agents');
		},
		onMutate: (newAgentInfo) => {
			qClient.setQueryData(['agents'], (prevAgents) => {
				prevAgents?.map((prevAgent) =>
					prevAgent.id === newAgentInfo.id ? newAgentInfo : prevAgent
				);
			});
		},
	});
}

function useGetAgent() {
	const { agentid } = useParams();
	return useQuery({
		queryKey: ['agent'],
		queryFn: async () => {
			if (agentid === 'creation') {
				return {};
			}
			try {
				const token = localStorage.getItem('accessToken'); // Retrieve the token
				const response = await fetch(
					`${process.env.REACT_APP_FLASK_APP_URL}/api/agent/${agentid}`,
					{
						method: 'GET',
						mode: 'cors',
						headers: {
							'Content-Type': 'application/json',
							Authorization: `Bearer ${token}`, // Add token in the Authorization header
						},
					}
				);
				if (!response.ok) throw Error('Error Message');
				const agentItem = await response.json();
				return Promise.resolve(agentItem?.agents ? agentItem?.agents[0] : agentItem?.agent ? agentItem?.agent : {}); // listItem
			} catch (theerror) {
				console.log(theerror);
			}
		},
		refetchOnWindowFocus: false,
	});
}

function useGetVoices() {
	// const { agentid } = useParams();
	return useQuery({
		queryKey: ['voices'],
		queryFn: async () => {
			try {
				const token = localStorage.getItem('accessToken'); // Retrieve the token
				const response = await fetch(
					`${process.env.REACT_APP_FLASK_APP_URL}/api/voices`,
					{
						method: 'GET',
						mode: 'cors',
						headers: {
							'Content-Type': 'application/json',
							Authorization: `Bearer ${token}`, // Add token in the Authorization header
						},
					}
				);
				if (!response.ok) throw Error('Error Message');
				const voices = await response.json();
				return Promise.resolve(voices); // listItem
			} catch (theerror) {
				console.log(theerror);
			}
		},
		refetchOnWindowFocus: false,
	});
}

function AgentCreation() {
	const { agentid } = useParams();
	const { mutateAsync: updateAgent, isPending: isUpdatingAgent } =
		useUpdateAgent();
	const { mutateAsync: createAgent, isPending: isCreatingAgent } =
		useCreateAgent();

	const {
		data: fetchedAgent = {},
		isError: isLoadingAgentsError,
		isFetching: isFetchingAgents,
		isAudioLoading: isLoadingAgents,
	} = useGetAgent();

	const {
		data: fetchedVoices = [],
		isError: isLoadingVoicesError,
		isFetching: isFetchingVoices,
	} = useGetVoices();

	console.log(fetchedAgent, 'fetchedAgent');
	const [validationErrors, setValidationErrors] = useState({});
	const [isSaving, setIsSaving] = useState(false);
	const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
	const [tempValues, setTempValues] = useState({});

	const handleSaveAgent = async (values) => {
		console.log(isSaving, 'isSaving');
		if (isSaving) return;

		setTempValues(values);
		setOpenConfirmDialog(true);
	};

	const handleConfirmSave = async () => {
		setIsSaving(true);
		setOpenConfirmDialog(false);

		const validateRequired = (value) => !!value;
		const validateEmail = (email) =>
			!!email.length &&
			email
				.toLowerCase()
				.match(
					/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
				);

		function validateAgent(user) {
			return {
				name: !validateRequired(user.name)
					? 'Agent Name is Required'
					: '',
				phone_number: !validateRequired(user.phone_number)
					? 'Phone Number is Required'
					: '',
				// email: !validateEmail(user.email) ? 'Incorrect Email Format' : '',
			};
		}

		const newValidationErrors = validateAgent(tempValues);

		if (Object.values(newValidationErrors).some((error) => error)) {
			setValidationErrors(newValidationErrors);
			setIsSaving(false);
			console.warn('validationErrors!', newValidationErrors);
			return;
		}

		setValidationErrors({});

		try {
			if (fetchedAgent?.id) {
				console.log('updateAgent!');
				await updateAgent({ id: fetchedAgent.id, ...tempValues });
			} else {
				console.log('createAgent!');
				await createAgent(tempValues);
			}
		} catch (error) {
			console.error('Failed to save agent:', error);
		} finally {
			setIsSaving(false);
		}
	};

	const handleCancelSave = () => {
		setIsSaving(false);
		setOpenConfirmDialog(false);
		setTempValues({});
	};

	return (
		<>
			<AgentForm onSave={handleSaveAgent} fetchedAgent={fetchedAgent} fetchedVoices={fetchedVoices.voices} />
			<Dialog
				open={openConfirmDialog}
				onClose={handleCancelSave}
				aria-labelledby='alert-dialog-title'
				aria-describedby='alert-dialog-description'
			>
				<DialogTitle id='alert-dialog-title'>{`Confirm agent ${agentid === 'creation' ? 'creation' : 'Update'
					}?`}</DialogTitle>
				<DialogContent>
					<DialogContentText id='alert-dialog-description'>
						Are you sure you want to{' '}
						{agentid === 'creation' ? 'create' : 'update'} this agent?
					</DialogContentText>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleCancelSave}>Cancel</Button>
					<Button onClick={handleConfirmSave} autoFocus>
						Confirm
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}

export default ExampleWithProviders;
