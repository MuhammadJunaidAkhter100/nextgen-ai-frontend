import React, {
  useState, useRef, useCallback, useEffect
} from 'react';
import { allNodesList, groupedNodesList, filteredNodesList } from '../../../CustomNodes/customIndex';
import './Builder.css'; // Assuming you put the styles in a separate CSS file

export default (params) => {
  const [openCategory, setOpenCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleCategory = (category, event) => {
    event.preventDefault();
    setOpenCategory(openCategory === category ? null : category);
  };

  const onDragStart = (event, nodeType, label, func) => {
    console.log('nodeType');
    console.log(nodeType);
    console.log('params');
    console.log(params);
    console.log('func');
    console.log(func);

    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/reactflow-label', label);
    event.dataTransfer.setData('application/reactflow-function', func);
    event.dataTransfer.effectAllowed = 'move';
  };
  let selected = false;
  const filteredNodes = Object.entries(allNodesList).filter(([key]) => key.includes(searchTerm));

  console.log(groupedNodesList);
  return (
    <aside className='node-selection-menu'>
      <span className='node-selection-exit' onClick={() => params.exit()}>X</span>
      <h2>Workflow Nodes</h2>
      <div className="description">You can drag these nodes to the flow chart.</div>
      {/* <div className="dndnode input" onDragStart={(event) => onDragStart(event, 'input')} draggable>
        Input Node
      </div>
      <div className="dndnode" onDragStart={(event) => onDragStart(event, 'default')} draggable>
        Default Node
      </div>
      <div className="dndnode output" onDragStart={(event) => onDragStart(event, 'output')} draggable>
        Output Node
      </div> */}
      <div className="dndnode selectorNode" onDragStart={(event) => onDragStart(event, 'selectorNode')} > {/* draggable */}
        Color Selector
      </div>
      <div className="dndnode start" onDragStart={(event) => onDragStart(event, 'start')} > {/* draggable */}
        START
      </div>
      <div className="dndnode sleep" onDragStart={(event) => onDragStart(event, 'sleep')} > {/* draggable */}
        Sleep
      </div>
      <div className="dndnode speak" onDragStart={(event) => onDragStart(event, 'speak')} > {/* draggable */}
        Twilio Speak
      </div>
      <div className="dndnode askquestion" onDragStart={(event) => onDragStart(event, 'askquestion')} > {/* draggable */}
        Ask Question Node
      </div>
      <div className="dndnode aiprompt" onDragStart={(event) => onDragStart(event, 'aiprompt')} > {/* draggable */}
        AI Prompt
      </div>
      <div className="dndnode cubetrigger" onDragStart={(event) => onDragStart(event, 'cubetrigger')} > {/* draggable */}
        Cube Trigger
      </div>
      <div className="dndnode evaluate" onDragStart={(event) => onDragStart(event, 'evaluate')} > {/* draggable */}
        Evaluate
      </div>
      {/* <div className="dndnode pure" onDragStart={(event) => onDragStart(event, 'pure', 'Evaluate', 'operator.eq')} > }
        Evaluate
      </div> */}
      <div className="dndnode subprocess" onDragStart={(event) => onDragStart(event, 'subprocess')} > {/* draggable */}
        SubProcess
      </div>
      <div className="dndnode transfer" onDragStart={(event) => onDragStart(event, 'transfer')} > {/* draggable */}
        Transfer
      </div>
      <div className="dndnode smarttransfer" onDragStart={(event) => onDragStart(event, 'smarttransfer')} > {/* draggable */}
        Smart Transfer
      </div>
      <div className="dndnode getvariable" onDragStart={(event) => onDragStart(event, 'getvariable')} > {/* draggable */}
        Get Variable
      </div>
      <div className="dndnode setvariable" onDragStart={(event) => onDragStart(event, 'setvariable')} > {/* draggable */}
        Set Variable
      </div>
      <div className="dndnode speakandtransfer" onDragStart={(event) => onDragStart(event, 'speakandtransfer')} > {/* draggable */}
        Speak & Transfer
      </div>
      <div className="dndnode textmessage" onDragStart={(event) => onDragStart(event, 'textmessage')} > {/* draggable */}
        Text Message
      </div>
      <div className="dndnode webhook" onDragStart={(event) => onDragStart(event, 'webhook')} > {/* draggable */}
        Webhook
      </div>
      <div className="dndnode send_dtmf" onDragStart={(event) => onDragStart(event, 'send_dtmf')} > {/* draggable */}
        Send DTMF
      </div>
      <div style={params.style} className="section">
        <div className="header">Nodes</div>
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search..."
        />
        <div className="body">
          {Object.entries(groupedNodesList)
            .filter(([category, nodes]) => category.includes(searchTerm) || nodes.some((node) => node.includes(searchTerm))
            )
            .map(([category, nodes]) => (
              <details key={category} open={openCategory === category}>
                <summary
                  className="summary"
                  onClick={(event) => toggleCategory(category, event)}
                >
                  {category}
                </summary>
                <div className="nodes">
                  {nodes
                    .filter((node) => node.includes(searchTerm))
                    .map((nodeKey) => (
                      <>
                        <p>{ nodeKey.split('::')[2] }</p>
                        <button
                          key={nodeKey}
                          className={`dndnode ${nodeKey.split('::')[1]}`}
                          onDragStart={(event) => onDragStart(event, nodeKey.split('::')[1], nodeKey.split('::')[0], nodeKey.split('::')[2])}
                          draggable
                        >
                          {nodeKey.split('::')[0]}
                        </button>
                      </>
                    ))}
                </div>
              </details>
            ))}
        </div>
      </div>
    </aside>
  );
};
