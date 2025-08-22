/* eslint-disable prefer-destructuring, no-shadow */
// import React, { useCallback } from 'react';
import React, {
  useState, useRef, useCallback, useEffect
} from 'react';
import { MagicWand } from '@radix-ui/react-icons';
import LaunchIcon from '@mui/icons-material/Launch';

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
// import parse from 'html-react-parser';
// import ReactHtmlParser from 'react-html-parser';
import { useSelector, useDispatch } from 'react-redux';
import { setReactFlowInstance, updateReactFlowInstance, resetReactFlowInstance } from 'enl-redux/actions/flowActions';

import ColorSelectorNode from '../../../CustomNodes/ColorSelectorNode';
import StartNode from '../../../CustomNodes/StartNode';
import TwilioSpeak from '../../../CustomNodes/TwilioSpeak';
import pureNew from '../../../CustomNodes/PureNew';
import subProcess from '../../../CustomNodes/SubProcess';
import sleepNode from '../../../CustomNodes/SleepNode';
import AskQuestion from '../../../CustomNodes/AskQuestion';
import AIPrompt from '../../../CustomNodes/AIPrompt';
import CubeTrigger from '../../../CustomNodes/CubeTrigger';
import SetVariable from '../../../CustomNodes/SetVariable';
import GetVariable from '../../../CustomNodes/GetVariable';
import Evaluate from '../../../CustomNodes/Evaluate';
import messages from './messages';
import Transfer from '../../../CustomNodes/Transfer';
import SmartTransfer from '../../../CustomNodes/SmartTransfer';
import SpeakAndTransfer from '../../../CustomNodes/SpeakAndTransfer';
import SendDTMF from '../../../CustomNodes/SendDTMF';
import TextMessage from '../../../CustomNodes/TextMessage';
import Webhook from '../../../CustomNodes/Webhook';
//   import TabsComponent from './Tabs';
//   import TabHeader from './TabHeader';

// import { nodes as initialNodes, edges as initialEdges } from './initial-elements';

import Sidebar from './Sidebar';
import SidebarEdit from './Sidebar-edit';
// import MyEditor from './MyEditor';
import CustomEdge from './customEdge';

import './Builder.css';
import { allNodesList } from '../../../CustomNodes/customIndex';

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
  cubetrigger: CubeTrigger,
  getvariable: GetVariable,
  setvariable: SetVariable,
  evaluate: Evaluate,
  subprocess: subProcess,
  selectorNode: ColorSelectorNode,
  transfer: Transfer,
  smarttransfer: SmartTransfer,
  speakandtransfer: SpeakAndTransfer,
  send_dtmf: SendDTMF,
  textmessage: TextMessage,
  webhook: Webhook,
};

const edgeTypes = {
  custom: CustomEdge,
};

const onInit = ((reactFlowInstance) => {
  console.log('flow loaded:', reactFlowInstance);
});

function WorkflowPage(props) {
  const title = brand.name + ' - React Flow';
  const description = brand.desc;
  const {
    intl
  } = props;
  // console.log(props);
  // console.log(userAttr);

  // console.log(allNodesList);
  console.log(nodeTypes);

  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(); // initialNodes
  const [edges, setEdges, onEdgesChange] = useEdgesState(); // initialEdges
  // const [reactFlowInstance, setReactFlowInstance] = useState(null);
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
    return Math.random().toString(16).slice(2);
  }, [nodes]);

  const [bgColor, setBgColor] = useState(initBgColor);
  // const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), []);
  const proOptions = { hideAttribution: true };

  // const [rfInstance, setRfInstance] = useState(null);
  const { setViewport, zoomIn, zoomOut } = useReactFlow();

  const onConnect = useCallback((params) => setEdges((eds) => addEdge({ ...params, type: 'custom' }, eds)), [setEdges]);

  const [text, setText] = useState();
  const handleTextChange = (newText) => {
    console.log(newText);
    setText(newText);
  };

  // const handleTransform = useCallback(() => {
  //   setViewport({ x: 0, y: 0, zoom: 0.75 }, { duration: 800 });
  // }, [setViewport]);
  const dispatch = useDispatch();
  const reactFlowInstance = useSelector((state) => state.reactFlow.instance);

  const handleInit = (instance) => {
    dispatch(setReactFlowInstance(instance));
  };

  useEffect(() => {
    if (nodes && reactFlowInstance) {
      const elements = document.querySelectorAll('.dndnode');
      elements.forEach(element => {
        // console.log(element);
        element.setAttribute('draggable', 'true');
      });
    }
  }, [nodes]);

  useEffect(() => {
    let thenode;
    if (reactFlowInstance) {
      let flow = reactFlowInstance.toObject();
      for (const [key, value] of Object.entries(flow.nodes)) {
        if (flow.nodes[key].id === options.nodeID) {
          thenode = flow.nodes[key];
          if (formData.fields && formData.values) {
            const newData = {};
            formData.fields.forEach((field, index) => {
              newData[field] = formData.values[index];
            });
            console.log(newData);
            setNodes((nds) => nds.map((node) => {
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
            thenode.data.handleTextChange(formData.values[0]); // we show the first field (typically inputValue) in the node itself
            thenode.data.text = formData.values[0];
            let otherValues = [];

            if (formData.fields.length > 1) {
              for (let i = 1; i < formData.fields.length; i++) {
                otherValues[formData.fields[i]] = formData.values[i];
              }
            }
            // let otherValues = Object.entries(formData.values).slice(1).reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {});
            thenode.data.kwargs = otherValues;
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

    if (typeof options.nodeType === 'string' && options.nodeType.trim() === 'twiliospeak') {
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
      setOptions(options => ({
        ...options,
        status: 'started'
      }));
      console.log(options.nodeID);
      // document.getElementsByClassName('editform')[0].elements[0].focus();
      // f.elements[0].focus();
      // f.inputValue.setAttribute('data-id', options.nodeID);
    }
  }, [options, formData, text, reactFlowInstance]); // , reactFlowInstance, nodes

  const formAction = useCallback((newState, nodeType = null, nodeID = null, newFields = null, newValues = null) => {
    // const formAction = (event) => {
    // setSubmitted(newState.toString());
    setOptions(options => ({
      ...options,
      status: newState.toString(),
      nodeID,
      nodeType
    }));
    setFormData({
      fields: newFields,
      values: newValues
    });

  }, [options, formData]);
  // };
  // const parentFunction = useCallback(() => {
  //   alert('Function called from Parent!');
  // }, []);

  const onChange = (event) => {
    setNodes((nds) => nds.map((node) => {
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

  /* eslint-disable no-param-reassign */
  const onRestore = useCallback(() => {
    let numNodes = 0;
    const restoreFlow = async () => {
      const token = localStorage.getItem('accessToken'); // Retrieve the token
      // let agentid = 1; // set this to use correct agentid -  TODO
      const url = `${process.env.REACT_APP_FLASK_APP_URL}/api/userflows/${agentid}`; // replace with your API URL
      // const url = `${process.env.REACT_APP_FLASK_APP_URL}/api/load`; // replace with your API URL
      try {
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`, // Add token to the Authorization header
          },
        });
        if (!response.ok) {
          throw new Error(
            `HTTP error! status: ${response.status}`
          );
        }
        let flow = await response.json();
        console.log(flow);
        flow = JSON.parse(flow.flow);
        console.log(flow);
        if (flow) {
          setNodes(nodes);
          flow.nodes.forEach((node, index, arr) => {
            // console.log(node, index, arr);
            console.log(node.id);
            node.type = node.type.toLowerCase();
            if ('data' in node) {
              if ('type' in node) {
                if (node.type === 'selectorNode') {
                  console.log('Found type selectorNode');
                  node.data.onChange = (onChange);
                }
              }
              if ('label' in node.data) {
                if (node.data.label.props) {
                  if ('children' in node.data.label.props) {
                    // console.log(node.data.label.props.children.length);
                    let kid = '';
                    for (let i = 0; i < node.data.label.props.children.length; i++) {
                      // console.log(node.data.label.props.children[i]);
                      if (node.data.label.props.children[i].type) {
                        kid += '<' + node.data.label.props.children[i].type + '>';
                        kid += node.data.label.props.children[i].props.children;
                        kid += '</' + node.data.label.props.children[i].type + '>';
                      } else {
                        kid += node.data.label.props.children[i];
                      }
                    }
                    // kid += '</>';
                    // console.log(node.type);
                    node.data.label = (
                      <>
                        {parse(kid)}
                      </>
                    );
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
      const baseKwargs = {
        creativity: '',
        responsiveness: '',
        interruptSecurity: '',
      };
      switch (type) {
        case 'pure':
          thelabel = `${label}`;
          category = 'pure';
          thetype = `${type}`;
          thefunction = (func !== undefined) ? func : 'pure';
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
          thetype = `${type}`;
          thefunction = 'twiliospeak';
          inputValue = '';
          kwargs = {
            auto_rephrase: '',
          };
          break;
        case 'getvariable':
          thelabel = `${type}`;
          category = 'variables';
          thetype = `${type}`;
          kwargs = { variable_name: '' };
          inputValue = '';
          thefunction = 'get_a_variable';
          break;
        case 'setvariable':
          thelabel = `${type}`;
          category = 'variables';
          thetype = `${type}`;
          kwargs = { variable_name: null, value: null };
          inputValue = null;
          thefunction = 'set_a_variable';
          break;
        case 'evaluate':
          thelabel = `${type}`;
          category = 'flow';
          thetype = `${type}`;
          kwargs = {
            identifier: ''
          };
          inputValue = null;
          thefunction = 'evaluate';
          break;
        case 'askquestion':
          thelabel = `${type}`;
          category = 'gpt';
          thetype = `${type}`;
          thefunction = 'askquestion';
          inputValue = '';
          kwargs = {
            identifier: '',
            required: '',
            auto_rephrase: '',
            extract_response: '',
          };
          break;
        case 'aiprompt':
          thelabel = `${type}`;
          category = 'gpt';
          thetype = `${type}`;
          thefunction = 'aiprompt';
          inputValue = '';
          kwargs = {
            creativity: '',
            identifier: '',
          };
          break;
        case 'cubetrigger':
          thelabel = `${type}`;
          category = 'flow';
          thetype = `${type}`;
          thefunction = 'cubetrigger';
          inputValue = '';
          kwargs = {
            'cube_name_to_transfer': '',
            'transfer_condition': '',
          };
          break;
        case 'sleep':
          thelabel = `${type}`;
          category = 'flow';
          thetype = `${type}`;
          thefunction = 'sleeping';
          inputValue = '';
          kwargs = {};
          break;
        case 'subprocess':
          thelabel = `${type}`;
          category = 'flow';
          thetype = `${type}`;
          thefunction = 'startprocess';
          inputValue = '';
          kwargs = {};
          break;
        case 'transfer':
          thelabel = `${type}`;
          category = 'flow';
          thetype = `${type}`;
          thefunction = 'transfer';
          inputValue = '';
          kwargs = {
            'department-a': '',
            'number-a': '',
            'department-b': '',
            'number-b': '',
            'department-c': '',
            'number-c': '',
          };
          break;
        case 'smarttransfer':
          thelabel = `${type}`;
          category = 'flow';
          thetype = `${type}`;
          thefunction = 'smarttransfer';
          inputValue = '';
          kwargs = {
            'department-a': '',
            'number-a': '',
            'department-b': '',
            'number-b': '',
            'department-c': '',
            'number-c': '',
          };
          break;
        case 'speakandtransfer':
          thelabel = `${type}`;
          category = 'flow';
          thetype = `${type}`;
          thefunction = 'speak_and_transfer';
          inputValue = '';
          kwargs = {
            params: '',
            'department-a': '',
            'number-a': '',
            'department-b': '',
            'number-b': '',
            'department-c': '',
            'number-c': '',
          };
          break;
        case 'send_dtmf':
          thelabel = `${type}`;
          category = 'flow';
          thetype = `${type}`;
          thefunction = 'send_dtmf';
          inputValue = '';
          kwargs = {};
          break;
        case 'textmessage':
          thelabel = `${type}`;
          category = 'flow';
          thetype = `${type}`;
          thefunction = 'text_message';
          inputValue = '';
          kwargs = {
            'phone_number': '',
            'message': '',
          };
          break;
        case 'webhook':
          thelabel = `${type}`;
          category = 'webhook';
          thetype = `${type}`;
          thefunction = 'webhook';
          inputValue = '';
          kwargs = {
            'description': '',
            'method': '',
            'url': '',
            'authorization': '',
            'headers': [],
            'query_parameters': [],
            'response_identifier': [],
            'content_type': '',
            'raw_body': '',
          };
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
    [reactFlowInstance],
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
      {/* <Helmet>
          <title>{title}</title>
          <meta name="description" content={description} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="twitter:title" content={title} />
          <meta property="twitter:description" content={description} />
        </Helmet>
        <PagePapper
          title={intl.formatMessage(messages.paperTitle)}
          icon="video_label"
          desc={intl.formatMessage(messages.paperSubtitle)}
        >
          <div className='workflow-header'>
            <TabHeader saveWorkflow={onSave}/>
          </div>
          <div className='workflow-subheader'>
            <TabsComponent />
          </div> */}
      {typeof (agentid) !== 'undefined' && agentid !== 0 ? (
        <div className="dndflow">
          <div className={`add-node-wrapper ${showMenu ? 'showMenu' : ''}`}>
            <Sidebar exit={() => setShowMenu(false)} />
          </div>
          <div className="reactflow-wrapper" ref={reactFlowWrapper}>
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
                onInit={handleInit}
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
                <span onClick={() => setShowMenu(!showMenu)} className='add-node'>+ Add Node</span>
                <Controls>
                  {/* <ControlButton style={{ width: '50px' }} onClick={onRestore}>Load</ControlButton>
                      <ControlButton style={{ width: '50px' }} onClick={onSave}>Save</ControlButton> */}
                  {/* <ControlButton onClick={handleTransform}>[x]</ControlButton> */}
                  <span onClick={() => handleAddNode()} className='add-node'>+ Add Node</span>
                </Controls>
                <Background color="#aaa" gap={16} />
              </ReactFlow>
            )}
          </div>
          <SidebarEdit formAction={formAction} text={text} formData={formData} handleTextChange={handleTextChange} options={options} />
        </div>
      ) : (
        <p style={{ color: 'red' }} >You must select an agent and click the Workflow icon <LaunchIcon /> to select an agent before visiting this page.<br />
          Click <a href='/app/pages/agent'>here</a> to go to the agents page</p>
      )}
      {/* </PagePapper> */}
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
