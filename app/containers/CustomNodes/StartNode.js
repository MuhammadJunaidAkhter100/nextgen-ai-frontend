import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

export default memo(({ data, isConnectable }) => {
  console.log(data);
  let newdata = {
    ...data,
    color: '#fff'
  };

  // data.setData('data');
  return (
    <div>
      <div className='node-actions add-node'>
        <div className='node-label'>
          <div className='node-icon-title'>
            {/* <span className='node-icon'></span> */}
            <span className='node-label-title'>+Add Node</span>
          </div>
          <span></span>
        </div>
      </div>
      <div className='node-actions'>
        <div className='node-label'>
          <div className='node-icon-title'>
            <span className='node-icon'></span>
            <span className='node-label-title'>Start</span>
          </div>
          <span></span>
        </div>
      </div>
      <Handle
        id="start"
        type="source"
        position={Position.Right}
        style={{
          zIndex: '1', top: '31px', right: '-3px', border: 'unset', borderRadius: 'unset', borderTopLeftRadius: '2px', borderBottomLeftRadius: '2px', height: '10px'
        }}
      />
      {/*
      <Handle
        type="source"
        position={Position.Right}
        id="start"
        style={{ top: 10, background: '#555555' }}
        isConnectable={isConnectable}
      /> */}
    </div>
  );
}
);
