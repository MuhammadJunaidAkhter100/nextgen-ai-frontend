import React, { memo, useState } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

export default memo(({ data, isConnectable }) => {
  console.log(data);
  console.log(data.label);

  data.inputValue;
  let inputWidth = 60;
  let inputHeight = 14;

  const [value, setValue] = useState(data.inputValue);
  const handleChange = (e) => {
    setValue(e.target.value);
    data.inputValue = e.target.value;
  };

  return (
    <div>
      {/* <Handle
        id="e-in"
        type="target"
        position={Position.Left}
        style={{
          top: '10px', left: '-3px', border: 'unset', borderRadius: 'unset', borderTopLeftRadius: '2px', borderBottomLeftRadius: '2px', height: '10px'
        }}
      /> */}
      <Handle
        id="PURE"
        type="target"
        position={Position.Left}
        style={{ top: '35px' }}
      />
      <Handle
        id="PURE2"
        type="target"
        position={Position.Left}
        style={{ bottom: '15px' }}
      />
      <div>
        {data.label || '=='}
      </div>
      <Handle
        id="__ignore__"
        type="source"
        position={Position.Right}
        style={{ top: '50%' }}
      />
      {/*
      <Handle
        id="e-out"
        type="source"
        position={Position.Right}
        style={{ bottom: '25px' }}
      />
      <Handle
        id="PURE3"
        type="source"
        position={Position.Right}
        style={{
          zIndex: '1', top: '10px', right: '-3px', border: 'unset', borderRadius: 'unset', borderTopLeftRadius: '2px', borderBottomLeftRadius: '2px', height: '10px'
        }}
      /> */}
    </div>
  );
});
