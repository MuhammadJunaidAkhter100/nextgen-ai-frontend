/* eslint-disable object-curly-newline */
/* eslint-disable no-mixed-spaces-and-tabs */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable operator-linebreak */
/* eslint-disable indent */
/* eslint-disable no-tabs */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
// https://www.material-react-table.com/docs/guides/detail-panel
import React, { useMemo, useState, useCallback, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { PapperBlock } from 'enl-components';
import { injectIntl, FormattedMessage } from 'react-intl';
import Collapse from '@mui/material/Collapse';

import {
	MaterialReactTable,
	// createRow,
	useMaterialReactTable,
} from 'material-react-table';
import {
	Box,
	Button,
	IconButton,
	Tooltip,
	Checkbox,
	ListItemIcon,
	MenuItem,
	Typography,
	lighten,
	darken,
} from '@mui/material';

import { useTheme, ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import useMediaQuery from '@mui/material/useMediaQuery';
// import Checkbox from '@material-ui/core/Checkbox';

import {
	QueryClient,
	QueryClientProvider,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LaunchIcon from '@mui/icons-material/Launch';

// import { makeStyles } from '@mui/material/styles';
import { Link } from 'react-router-dom';

import {
	// fakeData,
	usStates,
	trueFalse,
	directionOptions,
	sensitivityOptions,
	responseOptions,
	creativityOptions,
	voiceAgents,
} from './MakeData';
import messages from './messages';
import './index.css';

// import CrudForm from './crud';

const DetailPanelContent = (row) => {
	console.log('here');
	// console.log(row.row);
	console.log(row.row.original);
	// console.log(data);
	return (
		<>
			Active: {row.row.original.active}
			<br />
			AgentName: {row.row.original.agentName}
			<br />
			phoneNumber: {row.row.original.phoneNumber}
			<br />
			creativity: {row.row.original.creativity}
			<br />
			responsiveness: {row.row.original.responsiveness}
			<br />
			sensitivity: {row.row.original.sensitivity}
			<br />
			voice: {row.row.original.voice}
			<br />
		</>
	);
};

const Example = () => {
	const [validationErrors, setValidationErrors] = useState({});
	const [list, setList] = useState([]);
	const [error, setError] = useState(null);
	console.log('here');

	const theme = useTheme();
	// eslint-disable-next-line operator-linebreak
	const baseBackgroundColor =
		theme.palette.mode === 'dark'
			? 'rgba(44, 44, 44, 1)'
			: 'rgba(244, 255, 233, 1)';
	const baseTextColor =
		theme.palette.mode === 'dark'
			? 'rgba(255, 255, 255, 1)'
			: 'rgba(40, 40, 40, 1)';

	const columns = useMemo(
		() => [
			{
				accessorKey: 'id',
				header: 'Id',
				enableEditing: false,
				size: 80,
			},
			{
				accessorKey: 'active',
				header: 'Active',
				editVariant: 'Select',
				editSelectOptions: trueFalse,
				muiEditTextFieldProps: {
					select: true,
					required: true,
					error: !!validationErrors?.active,
					helperText: validationErrors?.active,
					// remove any previous validation errors when user focuses on the input
					onFocus: () =>
						setValidationErrors({
							...validationErrors,
							active: undefined,
						}),
					sx: (theme) => ({
						backgroundColor: darken(baseBackgroundColor, 0.1),
						color: baseTextColor,
					}),
				},
			},
			{
				accessorKey: 'agentName',
				header: 'Agent Name',
				muiEditTextFieldProps: {
					required: true,
					error: !!validationErrors?.agentName,
					helperText: validationErrors?.agentName,
					// remove any previous validation errors when user focuses on the input
					onFocus: () =>
						setValidationErrors({
							...validationErrors,
							agentName: undefined,
						}),
					sx: (theme) => ({
						backgroundColor: darken(baseBackgroundColor, 0.1),
						color: baseTextColor,
					}),
				},
			},
			{
				accessorKey: 'phoneNumber',
				header: 'Phone Number',
				muiEditTextFieldProps: {
					required: true,
					error: !!validationErrors?.phoneNumber,
					helperText: validationErrors?.phoneNumber,
					// remove any previous validation errors when user focuses on the input
					onFocus: () =>
						setValidationErrors({
							...validationErrors,
							phoneNumber: undefined,
						}),
					sx: (theme) => ({
						backgroundColor: darken(baseBackgroundColor, 0.1),
						color: baseTextColor,
					}),
				},
			},
			{
				accessorKey: 'direction',
				header: 'Direction',
				editVariant: 'Select',
				editSelectOptions: directionOptions,
				muiEditTextFieldProps: {
					select: true,
					required: true,
					error: !!validationErrors?.active,
					helperText: validationErrors?.active,
					// remove any previous validation errors when user focuses on the input
					onFocus: () =>
						setValidationErrors({
							...validationErrors,
							active: undefined,
						}),
					sx: (theme) => ({
						backgroundColor: darken(baseBackgroundColor, 0.1),
						color: baseTextColor,
					}),
				},
			},
			{
				accessorKey: 'sensitivity',
				header: 'Sensitivity',
				editVariant: 'Select',
				editSelectOptions: sensitivityOptions,
				muiEditTextFieldProps: {
					select: true,
					required: true,
					error: !!validationErrors?.sensitivity,
					helperText: validationErrors?.sensitivity,
					// remove any previous validation errors when user focuses on the input
					onFocus: () =>
						setValidationErrors({
							...validationErrors,
							sensitivity: undefined,
						}),
					sx: (theme) => ({
						backgroundColor: darken(baseBackgroundColor, 0.1),
						color: baseTextColor,
					}),
				},
			},
			{
				accessorKey: 'responsiveness',
				header: 'Response Speed',
				editVariant: 'Select',
				editSelectOptions: responseOptions,
				muiEditTextFieldProps: {
					select: true,
					required: true,
					error: !!validationErrors?.responsiveness,
					helperText: validationErrors?.responsiveness,
					// remove any previous validation errors when user focuses on the input
					onFocus: () =>
						setValidationErrors({
							...validationErrors,
							responsiveness: undefined,
						}),
					sx: (theme) => ({
						backgroundColor: darken(baseBackgroundColor, 0.1),
						color: baseTextColor,
					}),
				},
			},
			{
				accessorKey: 'creativity',
				header: 'AI Creativity',
				editVariant: 'Select',
				editSelectOptions: creativityOptions,
				muiEditTextFieldProps: {
					select: true,
					required: true,
					error: !!validationErrors?.creativity,
					helperText: validationErrors?.creativity,
					// remove any previous validation errors when user focuses on the input
					onFocus: () =>
						setValidationErrors({
							...validationErrors,
							creativity: undefined,
						}),
					sx: (theme) => ({
						backgroundColor: darken(baseBackgroundColor, 0.1),
						color: baseTextColor,
					}),
				},
			},
			// {
			//   accessorKey: 'email',
			//   header: 'Email',
			//   muiEditTextFieldProps: {
			//     type: 'email',
			//     required: true,
			//     error: !!validationErrors?.email,
			//     helperText: validationErrors?.email,
			//     // remove any previous validation errors when user focuses on the input
			//     onFocus: () => setValidationErrors({
			//       ...validationErrors,
			//       email: undefined,
			//     }),
			//     sx: (theme) => ({
			//       backgroundColor: darken(baseBackgroundColor, 0.1),
			//       color: baseTextColor,
			//     }),
			//   },
			// },
			{
				accessorKey: 'voice',
				header: 'Voice',
				editVariant: 'select',
				editSelectOptions: voiceAgents,
				muiEditTextFieldProps: {
					select: true,
					error: !!validationErrors?.voice,
					helperText: validationErrors?.voice,
					sx: (theme) => ({
						backgroundColor: darken(baseBackgroundColor, 0.1),
						color: baseTextColor,
					}),
				},
			},
		],
		[validationErrors]
	);

	// CREATE hook (post new user to api)
	function useCreateAgent() {
		const queryClient = useQueryClient();
		return useMutation({
			mutationFn: async (user) => {
				// send api update request here
				let userID = localStorage.getItem('userID');
				user.user_id = userID;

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
					// console.log('inner listItem:');
					// console.log(listItem[0].agents);
					// // for i in listItem[0].agents
					// listItem[0].agents.forEach((element) => {
					//   if (element.active === true) {
					//     element.active = 'True';
					//   } else {
					//     element.active = 'False';
					//   }
					// });
					// setList(listItem[0].agents);
					// setError(null);
					// console.log('final listItem:');
					// console.log(listItem);
					return Promise.resolve();
				} catch (theerror) {
					console.log(theerror);
				}

				// real api call end

				// await new Promise((resolve) => setTimeout(resolve, 1000)); // fake api call
				// return Promise.resolve();
			},
			// client side optimistic update
			onMutate: (newAgentInfo) => {
				queryClient.setQueryData(['agents'], (prevAgents = []) => [
					...prevAgents,
					{
						...newAgentInfo,
						id: (Math.random() + 1).toString(36).substring(7),
					},
				]);
			},
			// onSettled: () => queryClient.invalidateQueries({ queryKey: ['agents'] }), //refetch agents after mutation, disabled for demo
		});
	}

	// READ hook (get agents from api)
	function useGetAgents() {
		// console.log('get agents here');
		// console.log(fakeData);
		return useQuery({
			queryKey: ['agents'],
			queryFn: async () => {
				// start real api call
				let userID = localStorage.getItem('userID');
				console.log('userID:');
				console.log(userID);

				try {
					const token = localStorage.getItem('accessToken'); // Retrieve the token
					const response = await fetch(
						process.env.REACT_APP_FLASK_APP_URL + '/api/agents/' + userID,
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
					const listItem = await response.json();
					// console.log('inner listItem:');
					// console.log(listItem[0].agents);
					// for i in listItem[0].agents
					listItem[0].agents.forEach((element) => {
						if (element.active === true) {
							element.active = 'True';
						} else {
							element.active = 'False';
						}
					});
					setList(listItem[0].agents);
					setError(null);
					// console.log('final listItem:');
					// console.log(listItem);
					return Promise.resolve(listItem[0].agents); // listItem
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

	// UPDATE hook (put user in api)
	function useUpdateAgent() {
		const queryClient = useQueryClient();
		return useMutation({
			mutationFn: async (user) => {
				// send api update request here

				let userID = localStorage.getItem('userID');
				user.user_id = userID;
				user.agent_id = user.id;

				try {
					const token = localStorage.getItem('accessToken'); // Retrieve the token
					const response = await fetch(
						process.env.REACT_APP_FLASK_APP_URL + '/api/agent',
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
					const listItem = await response.json();
					// console.log('inner listItem:');
					// console.log(listItem[0].agents);
					// // for i in listItem[0].agents
					// listItem[0].agents.forEach((element) => {
					//   if (element.active === true) {
					//     element.active = 'True';
					//   } else {
					//     element.active = 'False';
					//   }
					// });
					// setList(listItem[0].agents);
					// setError(null);
					// console.log('final listItem:');
					// console.log(listItem);
					return Promise.resolve();
				} catch (theerror) {
					console.log(theerror);
				}

				// // real api call end

				// await new Promise((resolve) => setTimeout(resolve, 1000)); // fake api call
				// return Promise.resolve();
			},
			// client side optimistic update
			onMutate: (newAgentInfo) => {
				queryClient.setQueryData(['agents'], (prevAgents = []) =>
					prevAgents?.map((prevAgent) =>
						prevAgent.id === newAgentInfo.id ? newAgentInfo : prevAgent
					)
				);
			},
			// onSettled: () => queryClient.invalidateQueries({ queryKey: ['agents'] }), // refetch agents after mutation, disabled for demo
		});
	}

	// DELETE hook (delete user in api)
	function useDeleteAgent() {
		const queryClient = useQueryClient();
		return useMutation({
			mutationFn: async (agentId) => {
				// send api update request here
				let userID = localStorage.getItem('userID');

				try {
					const token = localStorage.getItem('accessToken'); // Retrieve the token
					const response = await fetch(
						process.env.REACT_APP_FLASK_APP_URL + '/api/agent',
						{
							method: 'DELETE',
							mode: 'cors',
							headers: {
								'Content-Type': 'application/json',
								Authorization: `Bearer ${token}`, // Add token in the Authorization header
							},
							body: JSON.stringify({
								agent_id: agentId,
								user_id: userID,
							}),
						}
					);
					if (!response.ok) throw Error('Error Message');
					const listItem = await response.json();
					// console.log('inner listItem:');
					// console.log(listItem[0].agents);
					// // for i in listItem[0].agents
					// listItem[0].agents.forEach((element) => {
					//   if (element.active === true) {
					//     element.active = 'True';
					//   } else {
					//     element.active = 'False';
					//   }
					// });
					// setList(listItem[0].agents);
					// setError(null);
					// console.log('final listItem:');
					// console.log(listItem);
					return Promise.resolve();
				} catch (theerror) {
					console.log(theerror);
				}
				// // real api call end
				// await new Promise((resolve) => setTimeout(resolve, 1000)); // fake api call
				// return Promise.resolve();
			},
			// client side optimistic update
			onMutate: (userId) => {
				queryClient.setQueryData(['agents'], (prevAgents) =>
					prevAgents?.filter((user) => user.id !== userId)
				);
			},
			// onSettled: () => queryClient.invalidateQueries({ queryKey: ['agents'] }), //refetch agents after mutation, disabled for demo
		});
	}

	// call CREATE hook
	const { mutateAsync: createAgent, isPending: isCreatingAgent } =
		useCreateAgent();

	// call READ hook
	const {
		data: fetchedAgents = [],
		isError: isLoadingAgentsError,
		isFetching: isFetchingAgents,
		isLoading: isLoadingAgents,
	} = useGetAgents();

	// call UPDATE hook
	const { mutateAsync: updateAgent, isPending: isUpdatingAgent } =
		useUpdateAgent();

	// call DELETE hook
	const { mutateAsync: deleteAgent, isPending: isDeletingAgent } =
		useDeleteAgent();

	const validateRequired = (value) => !!value.length;
	const validateEmail = (email) =>
		!!email.length &&
		email
			.toLowerCase()
			.match(
				/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
			);

	function validateAgent(user) {
		return {
			agentName: !validateRequired(user.agentName)
				? 'Agent Name is Required'
				: '',
			phoneNumber: !validateRequired(user.phoneNumber)
				? 'Phone Number is Required'
				: '',
			// email: !validateEmail(user.email) ? 'Incorrect Email Format' : '',
		};
	}

	// CREATE action
	const handleCreateAgent = async ({ values, table }) => {
		const newValidationErrors = validateAgent(values);
		if (Object.values(newValidationErrors).some((error) => error)) {
			setValidationErrors(newValidationErrors);
			return;
		}
		setValidationErrors({});
		await createAgent(values);
		table.setCreatingRow(null); // exit creating mode
	};

	// UPDATE action
	const handleSaveAgent = async ({ values, table }) => {
		const newValidationErrors = validateAgent(values);
		if (Object.values(newValidationErrors).some((error) => error)) {
			setValidationErrors(newValidationErrors);
			return;
		}
		setValidationErrors({});
		await updateAgent(values);
		table.setEditingRow(null); // exit editing mode
	};

	// DELETE action
	const openDeleteConfirmModal = (row) => {
		if (window.confirm('Are you sure you want to delete this agent?')) {
			deleteAgent(row.original.id);
		}
	};

	const openWorkflow = (row) => {
		console.log('opening workflow with agent id - ' + row.original.id);
		// if (window.confirm('Are you sure you want to open workflow?')) {
		window.open(`/app/pages/workflow/${row.original.id}`, '_self');
		// }
	};
	// const theme = useTheme();

	const table = useMaterialReactTable({
		columns,
		data: fetchedAgents,
		// initialState: { columnVisibility: { id: false } }, // hide firstName column by default
		renderDetailPanel: ({ row }) => <DetailPanelContent row={row} />,
		muiExpandButtonProps: ({ row, table }) => ({
			// onClick: () => table.setExpanded({ [row.id]: !row.getIsExpanded() }), // only 1 detail panel open at a time
			sx: {
				transform: row.getIsExpanded() ? 'rotate(180deg)' : 'rotate(-90deg)',
				transition: 'transform 0.2s',
			},
		}),
		// renderDetailPanel: ({ row }) => row.original.someCondition ? <DetailPanelContent /> : null,
		muiTableHeadProps: {
			sx: (theme) => ({
				'& tr:nth-of-type(odd):not([data-selected="true"]):not([data-pinned="true"]) > th':
				// '& thead':
				{
					backgroundColor: lighten(baseBackgroundColor, 0.1),
					color: baseTextColor,
				},
				'& tr:nth-of-type(odd):not([data-selected="true"]):not([data-pinned="true"]) > th > div > div > span > span > svg':
				{
					fill: 'white',
					filter: 'brightness(200%)',
					// svg-element {
					//   filter: brightness(150%);
					// }
				},
				'& tr:nth-of-type(odd):not([data-selected="true"]):not([data-pinned="true"]) > th > div > div > button > svg':
				{
					fill: 'white',
					filter: 'brightness(200%)',
					// svg-element {
					//   filter: brightness(150%);
					// }
				},
			}),
		},
		muiTableBodyProps: {
			sx: (theme) => ({
				'& tr:nth-of-type(odd):not([data-selected="true"]):not([data-pinned="true"]) > td':
				{
					backgroundColor: darken(baseBackgroundColor, 0.1),
					color: baseTextColor,
				},
				'& tr:nth-of-type(odd):not([data-selected="true"]):not([data-pinned="true"]):hover > td':
				{
					backgroundColor: darken(baseBackgroundColor, 0.2),
					color: baseTextColor,
				},
				'& tr:nth-of-type(even):not([data-selected="true"]):not([data-pinned="true"]) > td':
				{
					backgroundColor: lighten(baseBackgroundColor, 0.1),
					color: baseTextColor,
				},
				'& tr:nth-of-type(even):not([data-selected="true"]):not([data-pinned="true"]):hover > td':
				{
					backgroundColor: darken(baseBackgroundColor, 0.2),
					color: baseTextColor,
				},
			}),
		},
		mrtTheme: (theme) => ({
			baseBackgroundColor,
			baseTextColor,
			draggingBorderColor: theme.palette.secondary.main,
		}),
		createDisplayMode: 'row', // ('modal', and 'custom' are also available)
		editDisplayMode: 'row', // ('modal', 'cell', 'table', and 'custom' are also available)
		enableEditing: true,
		getRowId: (row) => row.id,
		muiToolbarAlertBannerProps: isLoadingAgentsError
			? {
				color: 'error',
				children: 'Error loading data',
			}
			: undefined,
		muiTableContainerProps: {
			sx: {
				minHeight: '500px',
			},
		},
		onCreatingRowCancel: () => setValidationErrors({}),
		onCreatingRowSave: handleCreateAgent,
		onEditingRowCancel: () => setValidationErrors({}),
		onEditingRowSave: handleSaveAgent,
		renderRowActions: ({ row, table }) => (
			<Box sx={{ display: 'flex', gap: '1rem' }}>
				<Tooltip title='Edit'>
					<IconButton onClick={() => table.setEditingRow(row)}>
						<EditIcon />
					</IconButton>
				</Tooltip>
				<Tooltip title='Delete'>
					<IconButton color='error' onClick={() => openDeleteConfirmModal(row)}>
						<DeleteIcon />
					</IconButton>
				</Tooltip>
				<Tooltip title='Cubes'>
					<Link to={`/app/pages/workflow/${row.original.id}`}>
						<IconButton color='info'>
							{' '}
							{/* onClick={() => openWorkflow(row)}> */}
							<LaunchIcon />
						</IconButton>
					</Link>
				</Tooltip>
			</Box>
		),
		renderTopToolbarCustomActions: ({ table }) => (
			<Button
				variant='contained'
				onClick={() => {
					table.setCreatingRow(true); // simplest way to open the create row modal with no default values
					// or you can pass in a row object to set default values with the `createRow` helper function
					// table.setCreatingRow(
					//   createRow(table, {
					//     //optionally pass in default values for the new row, useful for nested data or other complex scenarios
					//   }),
					// );
				}}
			>
				Create Agent
			</Button>
		),
		state: {
			isLoading: isLoadingAgents,
			isSaving: isCreatingAgent || isUpdatingAgent || isDeletingAgent,
			showAlertBanner: isLoadingAgentsError,
			showProgressBars: isFetchingAgents,
		},
	});

	const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
	// console.log('prefersDarkMode');
	// console.log(prefersDarkMode);
	const testtheme = React.useMemo(
		() =>
			createTheme({
				palette: {
					mode: prefersDarkMode ? 'dark' : 'light',
				},
			}),
		[prefersDarkMode]
	);
	return (
		<ThemeProvider theme={testtheme}>
			<CssBaseline />
			<MaterialReactTable table={table} />
		</ThemeProvider>
	);
};

const queryClient = new QueryClient();

const ExampleWithProviders = () => (
	// Put this with your other react-query providers near root of your app
	<QueryClientProvider client={queryClient}>
		<Example />
	</QueryClientProvider>
);

// export default ExampleWithProviders;

function AgentPage(props) {
	const title = brand.name + ' - React Flow';
	const description = brand.desc;
	const { intl } = props;

	// useEffect(() => {
	//   console.log('test');
	//   return () => {
	//   };
	// }, []);
	//
	// useEffect(() => {
	//   // Example.useGetAgents();
	//   console.log('test');
	//   // const userAttr = JSON.parse(localStorage.getItem('userAttr'));
	//   // console.log(userAttr);
	// }, []);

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
			<PapperBlock
				title={intl.formatMessage(messages.paperTitle)}
				icon='video_label'
				desc={intl.formatMessage(messages.paperSubtitle)}
			>
				<ExampleWithProviders />
				{/* <CrudForm/> */}
			</PapperBlock>
		</div>
	);
}

AgentPage.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(AgentPage);
