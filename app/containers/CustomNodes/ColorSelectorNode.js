import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import NodeInput from './NodeInput';
import NodeDatabase from './NodeDatabase';

export default memo(({ data, isConnectable }) => (
  <div>
    <Handle
      type="target"
      position={Position.Left}
      style={{ background: '#555555' }}
      onConnect={(params) => console.log('handle onConnect', params)}
      isConnectable={isConnectable}
    />
    <div className='node-actions'>
      <div className='node-data-connectors alt-connectors'>
        <span>
          <NodeInput />
        </span>
        <span>
          <NodeDatabase />
        </span>
      </div>
      <div className='node-label-wrapper'>
        <div className='node-label'>
          <div className='node-icon-title'>
            <span className='node-icon'></span>
            <span className='node-label-title'>Color Picker <strong>{data.color}</strong></span>
          </div>
          <span>
            <svg width="15" height="19" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.1713 2.40503H13.9213V2.90503H1.42126V2.40503H4.17126H4.48192L4.70159 2.18536L5.48193 1.40503H9.86061L10.6409 2.18536L10.8606 2.40503H11.1713ZM3.67126 17.905C2.98548 17.905 2.42126 17.3408 2.42126 16.655V5.40503H12.9213V16.655C12.9213 17.3408 12.3571 17.905 11.6713 17.905H3.67126Z" stroke="#808080" stroke-opacity="0.55" stroke-width="1.5"/>
            </svg>
          </span>
        </div>
        <div className='node-buttons'>
          <input className="nodrag" type="color" onChange={data.onChange} defaultValue={data.color} />
        </div>
      </div>
    </div>
    <Handle
      type="source"
      position={Position.Right}
      id="a"
      style={{ top: 10, background: '#555555' }}
      isConnectable={isConnectable}
    />
    <Handle
      type="source"
      position={Position.Right}
      id="b"
      style={{ bottom: 10, top: 'auto', background: '#555555' }}
      isConnectable={isConnectable}
    />
  </div>
)
);
