/* eslint-disable prefer-destructuring, no-shadow */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

// import React, { useCallback } from 'react';
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { MagicWand } from '@radix-ui/react-icons';
import { nanoid } from 'nanoid';
import LaunchIcon from '@mui/icons-material/Launch';

// import ReactFlow, {
//   ReactFlowProvider,
//   addEdge,
//   MiniMap,
//   Controls,
//   ControlButton,
//   Panel,
//   Background,
//   useNodesState,
//   useEdgesState,
//   useReactFlow,
// } from 'react-flow-renderer';

import ReactFlow, {
	ReactFlowProvider,
	useNodesState,
	useEdgesState,
	addEdge,
	Background,
	Controls,
	ControlButton,
	MiniMap,
	useReactFlow,
	Panel,
	SelectionMode,
} from 'reactflow';

import { useParams } from 'react-router-dom';

// import React from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { PagePapper } from 'enl-components';
import { injectIntl, FormattedMessage } from 'react-intl';
import parse from 'html-react-parser';
// import ReactHtmlParser from 'react-html-parser';

import ColorSelectorNode from '../../CustomNodes/ColorSelectorNode';
import StartNode from '../../CustomNodes/StartNode';
import TwilioSpeak from '../../CustomNodes/TwilioSpeak';
import pureNew from '../../CustomNodes/PureNew';
import subProcess from '../../CustomNodes/SubProcess';
import sleepNode from '../../CustomNodes/SleepNode';
import AskQuestion from '../../CustomNodes/AskQuestion';
import AIPrompt from '../../CustomNodes/AIPrompt';
import SetVariable from '../../CustomNodes/SetVariable';
import GetVariable from '../../CustomNodes/GetVariable';
import Evaluate from '../../CustomNodes/Evaluate';
import messages from './messages';
import Transfer from '../../CustomNodes/Transfer';
import SmartTransfer from '../../CustomNodes/SmartTransfer';
import SpeakAndTransfer from '../../CustomNodes/SpeakAndTransfer';
import SendDTMF from '../../CustomNodes/SendDTMF';
import TabsComponent from './Tabs';
import TabHeader from './TabHeader';

// import { nodes as initialNodes, edges as initialEdges } from './initial-elements';

import Sidebar from './Sidebar';
import SidebarEdit from './Sidebar-edit';
// import MyEditor from './MyEditor';
import CustomEdge from './components/customEdge';

import './index.css';
import { allNodesList } from '../../CustomNodes/customIndex';

const snapGrid = [20, 20];
const initBgColor = '#1A192B';
const connectionLineStyle = { stroke: '#ffffff' };
const defaultViewport = { x: 0, y: 0, zoom: 0.75 };

const nodeTypes = {
	pure: pureNew,
	start: StartNode,
	sleep: sleepNode,
	speak: TwilioSpeak,
	askquestion: AskQuestion,
	aiprompt: AIPrompt,
	getvariable: GetVariable,
	setvariable: SetVariable,
	evaluate: Evaluate,
	subprocess: subProcess,
	selectorNode: ColorSelectorNode,
	transfer: Transfer,
	smarttransfer: SmartTransfer,
	speakandtransfer: SpeakAndTransfer,
	send_dtmf: SendDTMF,
};

const edgeTypes = {
	custom: CustomEdge,
};

const onInit = (reactFlowInstance) => {
	console.log('flow loaded:', reactFlowInstance);
};

function WorkflowPage(props) {
	const title = brand.name + ' - React Flow';
	const description = brand.desc;
	const { intl } = props;
	// console.log(props);
	// console.log(userAttr);

	// console.log(allNodesList);
	console.log(nodeTypes);

	const reactFlowWrapper = useRef(null);
	const [nodes, setNodes, onNodesChange] = useNodesState(); // initialNodes
	const [edges, setEdges, onEdgesChange] = useEdgesState(); // initialEdges
	const [reactFlowInstance, setReactFlowInstance] = useState(null);
	const [submitted, setSubmitted] = useState('starting');

	const [options, setOptions] = useState({
		status: 'starting',
		nodeID: null,
		nodeType: null,
	});
	const [formData, setFormData] = useState({
		fields: null,
		values: null,
	});
	const [initialLoading, setInitialLoading] = useState(true);
	// const [nextID, setNextID] = useState(null);

	const [showMenu, setShowMenu] = useState(false);

	const flowKey = 'example-flow';

	const { agentid } = useParams();

	const getId = useCallback(() => {
		let maxValue = 0;
		// let maxNodeId = 0;
		// if (reactFlowInstance) {
		//   let flow = reactFlowInstance.toObject();
		//   for (let key in flow.nodes) {
		//     if (Object.hasOwn(flow.nodes, key)) {
		//       let val = parseInt(flow.nodes[key].id.replace('dndnode_', ''), 10);
		//       if (val > maxValue) {
		//         maxValue = val;
		//         maxNodeId = key;
		//       }
		//     }
		//   }
		//   maxValue += 2; // add for start node
		//   console.log('nodes.length:' + nodes.length + ' ' + maxValue);
		//   // setNextID(nextID + 1);
		// } else {
		//   console.log('no reactflowinstance');
		// }
		maxValue = nanoid();
		return `dndnode_${maxValue}`;
	}, [nodes]);
	// function getId() {
	//   console.log('current node:' + (nextID + 1));
	//   setNextID(nextID + 1);
	//   return `dndnode_${nextID + 1}`;
	// }

	const [bgColor, setBgColor] = useState(initBgColor);
	// const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), []);
	const proOptions = { hideAttribution: true };

	// const [rfInstance, setRfInstance] = useState(null);
	const { setViewport, zoomIn, zoomOut } = useReactFlow();

	const onConnect = useCallback(
		(params) => setEdges((eds) => addEdge({ ...params, type: 'custom' }, eds)),
		[setEdges]
	);

	const [text, setText] = useState();
	const handleTextChange = (newText) => {
		console.log(newText);
		setText(newText);
	};

	// const handleTransform = useCallback(() => {
	//   setViewport({ x: 0, y: 0, zoom: 0.75 }, { duration: 800 });
	// }, [setViewport]);

	useEffect(() => {
		if (nodes && reactFlowInstance) {
			const elements = document.querySelectorAll('.dndnode');
			elements.forEach((element) => {
				// console.log(element);
				element.setAttribute('draggable', 'true');
			});
		}
	}, [nodes]);

	useEffect(() => {
		// action on update of movies
		console.log('options');
		console.log(options);
		console.log('formData');
		console.log(formData);
		// console.log('values');
		// console.log(values);

		//     // dndnode_1-textarea
		//     let nodefield = document.getElementById(options.nodeID + '-textarea');
		//     // nodefield.value = 'test'; // formData.values;
		//     console.log(nodefield);
		//     // console.log(nodefield);
		//     //
		//     console.log(reactFlowInstance);
		let thenode;
		if (reactFlowInstance) {
			let flow = reactFlowInstance.toObject();
			for (const [key, value] of Object.entries(flow.nodes)) {
				if (flow.nodes[key].id === options.nodeID) {
					thenode = flow.nodes[key];
					console.log(thenode);
					console.log(thenode.data);
					if (formData.fields && formData.values) {
						const newData = {};
						formData.fields.forEach((field, index) => {
							newData[field] = formData.values[index];
						});
						console.log(newData);
						setNodes((nds) =>
							nds.map((node) => {
								if (node.id !== options.nodeID) {
									return node;
								}
								return {
									...node,
									data: {
										...node.data,
										...newData,
										// inputValue: formData.fields[0],
									},
								};
							})
						);
						console.log(thenode.data);
						console.log(thenode.data.kwargs);
						console.log(formData.fields);
						console.log(formData.values);
						thenode.data.handleTextChange(formData.values[0]); // we show the first field (typically inputValue) in the node itself
						thenode.data.text = formData.values[0];
						let otherValues = [];

						if (formData.fields.length > 1) {
							for (let i = 1; i < formData.fields.length; i++) {
								console.log(i);
								console.log(formData.fields[i]);
								console.log(formData.values[i]);
								otherValues[formData.fields[i]] = formData.values[i];
							}
						}
						// let otherValues = Object.entries(formData.values).slice(1).reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {});
						thenode.data.kwargs = otherValues;
						console.log(otherValues);
					}

					//           if (formData.values) {
					//             for (let index = 0; index < formData.values.length; index++) {
					//             // formData.values.forEach((i) => {
					//               console.log(index + ':' + formData.values[index]);
					//               // thenode.data.inputValue = formData.values[index];
					//               thenode.data.handleTextChange(formData.values[index]);
					//               thenode.data.text = formData.values[index];
					//
					//               setNodes((nds) => nds.map((node) => {
					//                 // console.log(node.type);
					//                 // console.log(node.id);
					//                 // console.log(options.nodeID);
					//                 if (node.id !== options.nodeID) {
					//                   return node;
					//                 }
					//
					//                 return {
					//                   ...node,
					//                   data: {
					//                     ...node.data,
					//                     inputValue: formData.values[index],
					//                   },
					//                 };
					//               })
					//               );
					//             }
					//           }
					// console.log(thenode.data.inputValue);
				}
			}
		}

		let f = document.getElementsByClassName('editform')[0];
		// let submitted = document.getElementById('submitted');
		console.log(options.status);
		console.log(options.nodeID);
		console.log(options.nodeType);

		console.log('Type of options.nodeType:', typeof options.nodeType);
		console.log('Value of options.nodeType:', options.nodeType);

		if (
			typeof options.nodeType === 'string' &&
			options.nodeType.trim() === 'twiliospeak'
		) {
			console.log('twiliospeak');
		} else {
			console.log('not twiliospeak');
		}

		switch (options.nodeType && options.nodeType.trim()) {
			case 'twiliospeak':
				console.log('twiliospeak');
				break;
			default:
				console.log('not twiliospeak');
				break;
		}

		if (options.status === 'starting') {
			setOptions((options) => ({
				...options,
				status: 'started',
			}));
			console.log(options.nodeID);
			// document.getElementsByClassName('editform')[0].elements[0].focus();
			// f.elements[0].focus();
			// f.inputValue.setAttribute('data-id', options.nodeID);
		}
	}, [options, formData, text, reactFlowInstance]); // , reactFlowInstance, nodes

	const formAction = useCallback(
		(
			newState,
			nodeType = null,
			nodeID = null,
			newFields = null,
			newValues = null
		) => {
			// const formAction = (event) => {
			console.log('form action');
			// console.log(newState.toString());
			console.log(newState);
			console.log(nodeType);
			console.log(nodeID);
			console.log(newFields);
			console.log(newValues);
			// setSubmitted(newState.toString());
			setOptions((options) => ({
				...options,
				status: newState.toString(),
				nodeID,
				nodeType,
			}));
			setFormData({
				fields: newFields,
				values: newValues,
			});

			// console.log(nodes);
			// const newNodes = nodes.map((node) => {
			//   if (node.id === nodeID) {
			//     return {
			//       ...node,
			//       data: {
			//         ...node.data,
			//         inputValue: 'Updated Item 2'
			//       }
			//     };
			//   }
			//   return node;
			// });
			// console.log(newNodes);
			// setNodes(newNodes);

			//     const targetValue = nodeID;
			//     console.log(targetValue);
			//
			//     const indexToUpdate = nodes.findIndex(item => item.id === targetValue);
			//     console.log(indexToUpdate);
			//
			//     // Create a new array with the updated item
			//     const updatedItem = {
			//       id: targetValue,
			//       data: {
			//         inputValue: 'Updated Item 2'
			//       }
			//     };
			//     console.log(updatedItem);
			//
			//     const updatedState = [...nodes.slice(0, indexToUpdate), updatedItem, ...nodes.slice(indexToUpdate + 1)];
			//     console.log(updatedState);

			// setNodes(updatedState);
			// Update the state with the new array
			// setState(updatedState);

			//   const newNode = {
			//   id: theid || getId(),
			//   type: `${type}`,
			//   position,
			//   data: {
			//     label: `${thelabel}`,
			//     category: `${category}`,
			//     type: `${thetype}`,
			//     function: `${thefunction}`,
			//     kwargs: {
			//       variable_name: ''
			//     },
			//     inputValue: `${inputValue}`,
			//     formAction
			//   },
			// };

			// setFields();

			// if (nodeType != null) {
			//   console.log(nodeType.toString());
			// }
			// if (nodeID != null) {
			//   console.log(nodeID);
			//   setFields({
			//     ...fields,
			//     nodeID
			//   });
			// }
			// console.log(submitted);
		},
		[options, formData]
	);
	// };
	// const parentFunction = useCallback(() => {
	//   alert('Function called from Parent!');
	// }, []);

	const onChange = (event) => {
		console.log('changed here');
		setNodes((nds) =>
			nds.map((node) => {
				console.log(node.type);
				console.log(node.id);
				// if (node.id !== '2') {
				//   return node;
				// }
				if (node.type !== 'selectorNode') {
					return node;
				}

				const color = event.target.value;

				console.log(color);
				setBgColor(color);

				return {
					...node,
					data: {
						...node.data,
						color,
					},
				};
			})
		);
	};
	// */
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

	const onSave = useCallback(() => {
		console.log('Saving');
		const saveFlow = async () => {
			if (reactFlowInstance) {
				let flow = reactFlowInstance.toObject();
				for (const [key, value] of Object.entries(flow.nodes)) {
					flow.nodes[key].type = String(flow.nodes[key].type).toUpperCase();
					// console.log(key, value);
					// console.log(String(flow.nodes[key].type).toUpperCase());
					// console.log(value.type);
					// console.log(typeof (value.data.kwargs));
					// console.log(value.data.kwargs);

					// fix kwargs parameter so it will stringify correctly.
					let kwargs = fixObject(value.data.kwargs);
					value.data.kwargs = kwargs;
				}

				let myVariables = {};
				let savedData = {
					id: 123456789,
					name: 'ThisFlow',
					nodes: flow.nodes,
					edges: flow.edges,
					variables: myVariables,
				};
				console.log(flow.nodes);
				console.log(savedData);
				console.log(JSON.stringify(flow.nodes));
				console.log(JSON.stringify(savedData));

				// let url = `${process.env.REACT_APP_FLASK_APP_URL}/api/save`;
				// try {
				//   const response = await fetch(url, {
				//     method: 'POST',
				//     mode: 'no-cors',
				//     cache: 'no-cache',
				//     credentials: 'same-origin',
				//     headers: {
				//       'Content-Type': 'application/json',
				//     },
				//     redirect: 'follow',
				//     referrerPolicy: 'no-referrer',
				//     body: JSON.stringify(savedData),
				//   })
				//     .then(response => {
				//       let data = response.text();
				//       return data;
				//     })
				//     .then((data) => {
				//       Promise.resolve(data ? JSON.parse(data) : {});
				//     })
				//     .catch((error) => {
				//       Promise.reject(error);
				//     });
				// } catch (e) {
				//   console.log(e);
				// }

				// database save
				try {
					let url = `${process.env.REACT_APP_FLASK_APP_URL}/api/userflows`;
					const accessToken = localStorage.getItem('accessToken'); // Retrieve the access token
					if (!accessToken) {
						console.error('Access token is missing');
						return; // If the access token is missing, stop the function
					}
					let postData = {
						agentid, // change to use proper agent - TODO
						flow: savedData,
					};
					const response = await fetch(url, {
						method: 'POST',
						mode: 'cors',
						cache: 'no-cache',
						credentials: 'same-origin',
						headers: {
							'Content-Type': 'application/json',
							Authorization: `Bearer ${accessToken}`, // Add Authorization header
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

				// const fileName = `${get(id)}.json`;
				// const text = JSON.stringify(
				//     {
				//         id: get(id),
				//         name: get(name),
				//         nodes: get(nodes),
				//         edges: get(edges),
				//         variables: get(variables),
				//     },
				//     null,
				//     4
				// );
				// const blob = new Blob([text], { type: "application/json" });
				// const url = window.URL || window.webkitURL;
				// const link = url.createObjectURL(blob);
				//
				// let a = document.createElement("a");
				// a.setAttribute("download", fileName);
				// a.setAttribute("href", link);
				// document.body.appendChild(a);
				// a.click();
				// document.body.removeChild(a);
			}
		};
		saveFlow();
	}, [reactFlowInstance]);

	/* eslint-disable no-param-reassign */
	const onRestore = useCallback(() => {
		console.log('Loading');
		let numNodes = 0;
		const restoreFlow = async () => {
			console.log('agentID');
			console.log(agentid);

			// let agentid = 1; // set this to use correct agentid -  TODO
			const url = `${process.env.REACT_APP_FLASK_APP_URL}/api/userflows/${agentid}`; // replace with your API URL
			// const url = `${process.env.REACT_APP_FLASK_APP_URL}/api/load`; // replace with your API URL
			try {
				const accessToken = localStorage.getItem('accessToken'); // Retrieve the access token

				if (!accessToken) {
					console.error('Access token is missing');
					return; // If the access token is missing, stop the function
				}

				const response = await fetch(url, {
					headers: {
						Authorization: `Bearer ${accessToken}`
					}
				});
				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}
				let flow = await response.json();
				console.log(flow);
				flow = JSON.parse(flow[0].flow);
				console.log(flow);
				if (flow) {
					console.log(flow.viewport);
					setNodes(nodes);
					console.log(nodes);
					console.log(flow.nodes);
					flow.nodes.forEach((node, index, arr) => {
						// console.log(node, index, arr);
						console.log(node.id);
						node.type = node.type.toLowerCase();
						if ('data' in node) {
							if ('type' in node) {
								if (node.type === 'selectorNode') {
									console.log('Found type selectorNode');
									node.data.onChange = onChange;
								}
							}
							if ('label' in node.data) {
								if (node.data.label.props) {
									if ('children' in node.data.label.props) {
										// console.log(node.data.label.props.children.length);
										let kid = '';
										for (
											let i = 0;
											i < node.data.label.props.children.length;
											i++
										) {
											// console.log(node.data.label.props.children[i]);
											if (node.data.label.props.children[i].type) {
												kid +=
													'<' + node.data.label.props.children[i].type + '>';
												kid += node.data.label.props.children[i].props.children;
												kid +=
													'</' + node.data.label.props.children[i].type + '>';
											} else {
												kid += node.data.label.props.children[i];
											}
										}
										// kid += '</>';
										// console.log(node.type);
										node.data.label = <>{parse(kid)}</>;
									}
								}
							} else if ('inputValue' in node.data) {
								console.log(node.data.inputValue);
								console.log(node.data.text);
							}
						}
						node.data.id = node.id;
						node.data.formAction = formAction;
						node.data.handleTextChange = handleTextChange;
						// node.data.text = text;
						numNodes = index;
					});
					console.log('nodes loaded:' + numNodes);
					// nextID = numNodes;
				}
				setNodes(flow.nodes || []);
				setEdges(flow.edges || []);
			} catch (e) {
				console.log(e);
				setNodes([]);
				setEdges([]);
			}
		};
		restoreFlow();
	}, [setNodes, setViewport]);
	/* eslint-enable no-param-reassign */

	useEffect(() => {
		console.log('test');
		// const queryParams = new URLSearchParams(window.location.search);
		// const agent = queryParams.get('agentid');
		// console.log('agent');
		// console.log(agent);
		onRestore();
		// handleTransform();
		setInitialLoading(false);
		// const userAttr = JSON.parse(localStorage.getItem('userAttr'));
		// console.log(userAttr);
	}, []);

	const onAdd = useCallback(() => {
		const newNode = {
			id: getId(),
			// data: { label: 'Added node' },
			data: { label: 'Added node', onChange, color: initBgColor },
			type: 'selectorNode',
			// style: { border: '1px solid #777', padding: 10 },
			position: {
				x: Math.random() * window.innerWidth - 100,
				y: Math.random() * window.innerHeight,
			},
		};
		setNodes((nds) => nds.concat(newNode));
	}, [setNodes]);

	const onDragOver = useCallback((event) => {
		event.preventDefault();
		event.dataTransfer.dropEffect = 'move';
	}, []);

	const onDrop = useCallback(
		(event) => {
			event.preventDefault();

			const type = event.dataTransfer.getData('application/reactflow');
			let label = event.dataTransfer.getData('application/reactflow-label');
			let func = event.dataTransfer.getData('application/reactflow-function');

			console.log('droptype');
			console.log(type);
			console.log(label);
			console.log(func);
			console.log(event);
			// check if the dropped element is valid
			if (typeof type === 'undefined' || !type) {
				return;
			}

			// reactFlowInstance.project was renamed to reactFlowInstance.screenToFlowPosition
			// and you don't need to subtract the reactFlowBounds.left/top anymore
			// details: https://reactflow.dev/whats-new/2023-11-10
			const position = reactFlowInstance.screenToFlowPosition({
				x: event.clientX,
				y: event.clientY,
			});

			let thelabel;
			let category;
			let thefunction;
			let thetype;
			let theid;
			let inputValue;
			let kwargs;
			// let sensitivity;
			// let responsiveness;
			// let creativity;
			// let voice;
			/*
	  const myRefSpeak = useRef();
	  const myRefSleep = useRef();
	  const myRefSubProcess = useRef();
	  const myRefPure = useRef();
	  */
			console.log('NODE type:' + type);
			switch (type) {
				case 'pure':
					thelabel = `${label}`;
					category = 'pure';
					// thetype = 'pure';
					thetype = `${type}`;
					thefunction = func !== undefined ? func : 'pure';
					// thefunction = 'exec';
					kwargs = {};
					break;
				case 'start':
					theid = 'start';
					thelabel = `${type}`;
					category = 'flow';
					thetype = `${type}`;
					thefunction = '__ignore__';
					kwargs = {};
					break;
				case 'speak':
					thelabel = `${type}`;
					category = 'twilio';
					thetype = `${type}`; // .toUpperCase();
					thefunction = 'twiliospeak';
					inputValue = '';
					kwargs = {
						params: '',
						sensitivity: '',
						responsiveness: '',
						creativity: '',
						voice: '',
					};
					break;
				case 'getvariable':
					thelabel = `${type}`;
					category = 'variables';
					thetype = `${type}`; // .toUpperCase();
					kwargs = { variable_name: '' }; // variable_name: ''
					inputValue = '';
					thefunction = 'get_a_variable';
					break;
				case 'setvariable':
					thelabel = `${type}`;
					category = 'variables';
					thetype = `${type}`; // .toUpperCase();
					kwargs = { variable_name: null, value: null }; // variable_name: null,
					inputValue = null;
					thefunction = 'set_a_variable';
					break;
				case 'evaluate':
					thelabel = `${type}`;
					category = 'flow';
					thetype = `${type}`; // .toUpperCase();
					kwargs = {
						identifier: '',
					};
					inputValue = '';
					thefunction = 'evaluate';
					break;
				case 'askquestion':
					thelabel = `${type}`;
					category = 'gpt';
					thetype = `${type}`; // .toUpperCase();
					thefunction = 'askquestion';
					inputValue = '';
					kwargs = {
						params: '',
						voice: '',
						identifier: '',
						required: '',
						silence_threshold: '',
						speed: '',
						auto_rephrase: '',
						extract_response: '',
					};
					break;
				case 'aiprompt':
					thelabel = `${type}`;
					category = 'gpt';
					thetype = `${type}`; // .toUpperCase();
					thefunction = 'aiprompt';
					inputValue = '';
					kwargs = {
						identifier: '',
					};
					break;
				case 'sleep':
					thelabel = `${type}`;
					category = 'flow';
					thetype = `${type}`; // .toUpperCase();
					thefunction = 'sleeping';
					inputValue = '';
					kwargs = {};
					break;
				case 'subprocess':
					thelabel = `${type}`;
					category = 'flow';
					thetype = `${type}`; // .toUpperCase();
					thefunction = 'startprocess';
					inputValue = '';
					kwargs = {};
					break;
				case 'transfer':
					thelabel = `${type}`;
					category = 'flow';
					thetype = `${type}`; // .toUpperCase();
					thefunction = 'transfer';
					inputValue = '';
					kwargs = {
						numbers: {},
					};
					break;
				case 'smarttransfer':
					thelabel = `${type}`;
					category = 'flow';
					thetype = `${type}`; // .toUpperCase();
					thefunction = 'smarttransfer';
					inputValue = '';
					kwargs = {
						numbers: {},
					};
					break;
				case 'speakandtransfer':
					thelabel = `${type}`;
					category = 'flow';
					thetype = `${type}`; // .toUpperCase();
					thefunction = 'speak_and_transfer';
					inputValue = '';
					kwargs = {
						params: '',
						numbers: '',
					};
					break;
				case 'send_dtmf':
					thelabel = `${type}`;
					category = 'flow';
					thetype = `${type}`; // .toUpperCase();
					thefunction = 'send_dtmf';
					inputValue = '';
					kwargs = {};
					break;
				default:
					console.log(`Sorry, unknown type ${type}.`);
			}
			const tempNodeID = theid || getId();
			console.log('theid:' + theid + ' ' + tempNodeID);
			console.log(kwargs);
			let newNode = {};

			if (inputValue == null) {
				newNode = {
					id: tempNodeID, // theid || getId(),
					type: `${type}`,
					position,
					data: {
						id: tempNodeID,
						label: `${thelabel}`,
						category: `${category}`,
						type: `${thetype}`,
						function: `${thefunction}`,
						kwargs,
						inputValue: `${inputValue}`,
						formAction,
						handleTextChange,
						// text
					},
				};
			} else {
				newNode = {
					id: tempNodeID, // theid || getId(),
					type: `${type}`,
					position,
					data: {
						id: tempNodeID,
						label: `${thelabel}`,
						category: `${category}`,
						type: `${thetype}`,
						function: `${thefunction}`,
						kwargs,
						inputValue: `${inputValue}`,
						formAction,
						handleTextChange,
						// text
					},
				};
			}
			console.log(inputValue);
			if (inputValue == null) {
				console.log(newNode);
			}
			console.log(newNode.id);
			console.log(newNode);
			setNodes((nds) => nds.concat(newNode));
		},
		[reactFlowInstance]
	);

	// const handleFocus = (e) => {
	//   console.log('called from child');
	//   // document.querySelector('#dialog').className = 'hide';
	//   // document.querySelector('#dialog').style.display = 'none';
	//   // document.querySelector('#dialog').style.width = '0px';
	//   // document.querySelector('#dialog').style.padding = '0';
	// };
	// const fitOptions = {
	//   padding: 0,
	//   includeHiddenNodes: true,
	//   minZoom: 0.25,
	//   maxZoom: 1.5,
	//   duration: 500
	//   // nodes?: (Partial<Node> & { id: Node['id'] })[];
	// };

	const handleAddNode = () => {
		document.querySelector('#dialog').className = 'hide';
		document.querySelector('#dialog').style.display = 'none';
		document.querySelector('#dialog').style.width = '0px';
		document.querySelector('#dialog').style.padding = '0';
		setShowMenu(!showMenu);
	};

	const onNodeClick = (event, node) => {
		console.log('Node clicked:', node);
		if (node.id === 'start') {
			document.querySelector('#dialog').className = 'hide';
			document.querySelector('#dialog').style.display = 'none';
			document.querySelector('#dialog').style.width = '0px';
			document.querySelector('#dialog').style.padding = '0';
			setShowMenu(!showMenu);
		} else {
			setShowMenu(false);
		}
		// You can trigger other actions here, such as opening a menu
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
			<PagePapper
				title={intl.formatMessage(messages.paperTitle)}
				icon='video_label'
				desc={intl.formatMessage(messages.paperSubtitle)}
			>
				<div className='workflow-header'>
					<TabHeader saveWorkflow={onSave} />
				</div>
				<div className='workflow-subheader'>
					<TabsComponent />
				</div>
				{typeof agentid !== 'undefined' && agentid !== 0 ? (
					<div className='dndflow'>
						<div className={`add-node-wrapper ${showMenu ? 'showMenu' : ''}`}>
							<Sidebar exit={() => setShowMenu(false)} />
						</div>
						<div className='reactflow-wrapper' ref={reactFlowWrapper}>
							{!initialLoading && (
								<ReactFlow
									nodes={nodes}
									edges={edges}
									onNodesChange={onNodesChange}
									onEdgesChange={onEdgesChange}
									onConnect={onConnect}
									onNodeClick={onNodeClick}
									// onInit={onInit}
									// onInit={setRfInstance}
									onInit={setReactFlowInstance}
									// onLoad={(instance) => setTimeout(() => setReactFlowInstance.fitView(), 0)}
									onDrop={onDrop}
									onDragOver={onDragOver}
									proOptions={proOptions}
									// fitView
									// style={{ background: bgColor }}
									nodeTypes={nodeTypes}
									edgeTypes={edgeTypes}
									connectionLineStyle={connectionLineStyle}
									snapToGrid={true}
									snapGrid={snapGrid}
									/* Figma-like controls below */
									defaultViewport={defaultViewport}
									panOnScroll={true}
									selectionOnDrag={true}
									selectionMode={SelectionMode.Partial}
								>
									<span
										onClick={() => setShowMenu(!showMenu)}
										className='add-node'
									>
										+ Add Node
									</span>
									<Controls>
										{/* <ControlButton style={{ width: '50px' }} onClick={onRestore}>Load</ControlButton>
                    <ControlButton style={{ width: '50px' }} onClick={onSave}>Save</ControlButton> */}
										{/* <ControlButton onClick={handleTransform}>[x]</ControlButton> */}
										<span onClick={() => handleAddNode()} className='add-node'>
											+ Add Node
										</span>
									</Controls>
									<Background color='#aaa' gap={16} />
								</ReactFlow>
							)}
						</div>
						<SidebarEdit
							formAction={formAction}
							text={text}
							formData={formData}
							handleTextChange={handleTextChange}
							options={options}
						/>
					</div>
				) : (
					<p style={{ color: 'red' }}>
						You must select an agent and click the Workflow icon <LaunchIcon />{' '}
						to select an agent before visiting this page.
						<br />
						Click <a href='/app/pages/agent'>here</a> to go to the agents page
					</p>
				)}
			</PagePapper>
		</div>
	);

	/* <Panel position="top-right" style={{
	zindex: 999999999999999,
	position: 'absolute',
	right: 0,
	top: 0
  }} >
	<button style={{ cursor: 'pointer', zIndex: '99999' }} onClick={onSave}>save</button>
	<button onClick={onRestore}>restore</button>
	<button onClick={onAdd}>add node</button>
  </Panel> */
	/* <MiniMap
	nodeStrokeColor={(n) => {
	  if (n.style?.background) return n.style.background;
	  if (n.type === 'input') return '#0041d0';
	  if (n.type === 'output') return '#ff0072';
	  if (n.type === 'default') return '#1a192b';
	  if (n.type === 'selectorNode') return '#000000';

	  return '#eee';
	}}
	nodeColor={(n) => {
	  if (n.style?.background) return n.style.background;

	  return '#fff';
	}}
	nodeBorderRadius={2}
  /> */
	/* <ControlButton style={{ width: '50px' }} onClick={onAdd}>Add</ControlButton> */

	// return (
	//   <div>
	//     <Helmet>
	//       <title>{title}</title>
	//       <meta name="description" content={description} />
	//       <meta property="og:title" content={title} />
	//       <meta property="og:description" content={description} />
	//       <meta property="twitter:title" content={title} />
	//       <meta property="twitter:description" content={description} />
	//     </Helmet>
	//     <PapperBlock
	//       title={intl.formatMessage(messages.paperTitle)}
	//       icon="video_label"
	//       desc={intl.formatMessage(messages.paperSubtitle)}
	//     >
	//       <FormattedMessage {...messages.content} />
	//     </PapperBlock>
	//   </div>
	// );
}

WorkflowPage.propTypes = {
	intl: PropTypes.object.isRequired,
};

// wrapping with ReactFlowProvider is done outside of the component
// function FlowWithProvider(props) {
//   return (
//     <ReactFlowProvider>
//       <WorkflowPage {...props} />
//     </ReactFlowProvider>
//   );
// }
//
// FlowWithProvider.propTypes = { intl: PropTypes.object.isRequired };

export default injectIntl(WorkflowPage); // FlowWithProvider); // WorkflowPage
