/* eslint-disable no-tabs */
/* eslint-disable indent */
import React, { useCallback, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Papper } from 'enl-components';
import { injectIntl } from 'react-intl';
import TabContext from '@mui/lab/TabContext';
import TabPanel from '@mui/lab/TabPanel';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import Header from './components/Header';
import Settings from './components/Settings';
import Builder from './components/Builder';
import EnrollmentHistory from './components/EnrollmentHistory';
import ExecutionLog from './components/ExecutionLog';

function AgentWorkflowManagement(props) {
	const { intl } = props;
	const title = brand.name + ' - Agent Workflow Management';
	const description = brand.desc;
	const [currentTab, setCurrentTab] = useState('builder');
	const reactFlowInstance = useSelector((state) => state.reactFlow.instance);
	const { agentid } = useParams(); 
	const [flowName, setFlowName] = useState('');

	useEffect(() => {
		const fetchFlow = async () => {
			if (reactFlowInstance) {
				try {
					const url = `${process.env.REACT_APP_FLASK_APP_URL}/api/userflows/${agentid}`;

					const token = localStorage.getItem('accessToken');
					const response = await fetch(url, {
					headers: {
						Authorization: `Bearer ${token}`, 
					},
					});
					if (!response.ok) {
					throw new Error(
						`HTTP error! status: ${response.status}`
					);
					}
					let flow = await response.json();
					console.log(flow, 'flow from api');
					flow = JSON.parse(flow.flow);
					setFlowName(flow.name);
				} catch (error) {
					console.error('Error fetching flow:', error);
				}
			}
		};

		fetchFlow();
	}, [reactFlowInstance]);

	const handleTabChange = (_, val) => {
		setCurrentTab(val);
	};

	/* eslint-disable prefer-arrow-callback,  func-names */
	function fixObject(arr) {
		let rv = {};
		Object.keys(arr).forEach((element) => {
			console.log(element);
			rv[element] = arr[element];
		});
		console.log(rv);
		return rv;
	}

	const handleSave = useCallback(() => {
		console.log('Saving');
		const saveFlow = async () => {
			if (reactFlowInstance) {
				let flow = reactFlowInstance.toObject();
				for (const [key, value] of Object.entries(flow.nodes)) {
					flow.nodes[key].type = String(flow.nodes[key].type).toUpperCase();
					// fix kwargs parameter so it will stringify correctly.
					let kwargs = fixObject(value.data.kwargs);
					value.data.kwargs = kwargs;
				}

				let myVariables = {};
				let savedData = {
					id: 123456789,
					name: flowName,
					nodes: flow.nodes,
					edges: flow.edges,
					variables: myVariables,
				};

				// database save
				let url = `${process.env.REACT_APP_FLASK_APP_URL}/api/userflows`;
				try {
					let postData = {
						agentid, // change to use proper agent -  TODO
						flow: savedData,
					};
					const token = localStorage.getItem('accessToken'); // Retrieve the token
					await fetch(url, {
						method: 'POST',
						mode: 'cors',
						cache: 'no-cache',
						credentials: 'same-origin',
						headers: {
							'Content-Type': 'application/json',
							Authorization: `Bearer ${token}`, // Add token to the Authorization header
						},
						redirect: 'follow',
						referrerPolicy: 'no-referrer',
						body: JSON.stringify(postData),
					})
						.then((response) => {
							let data = response.text();
							return data;
						})
						.then((data) => {
							Promise.resolve(data ? JSON.parse(data) : {});
						})
						.catch((error) => {
							Promise.reject(error);
						});
				} catch (e) {
					console.log(e);
				}
				// database save

				// localStorage.setItem(flowKey, JSON.stringify(savedData));
				console.log(JSON.stringify(savedData));
			}
		};
		saveFlow();
	}, [reactFlowInstance, flowName]);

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
			<Papper disablePadding>
				<TabContext value={currentTab}>
					<Header
						handleTabChange={handleTabChange}
						handleSave={handleSave}
						flowName={flowName}
						setFlowName={setFlowName}
					/>
					{/* Content */}
					<TabPanel value='builder' sx={{ p: 0 }}>
						<Builder />
					</TabPanel>
					<TabPanel value='settings'>
						<Settings />
					</TabPanel>
					<TabPanel value='enrollment_history'>
						<EnrollmentHistory />
					</TabPanel>
					<TabPanel value='execution_logs'>
						<ExecutionLog />
					</TabPanel>
				</TabContext>
			</Papper>
		</div>
	);
}

AgentWorkflowManagement.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(AgentWorkflowManagement);
