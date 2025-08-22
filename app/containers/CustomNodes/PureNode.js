import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

const PureNode = ({
  data,
  targetPosition = Position.Top,
  sourcePosition = Position.Bottom,
  id = '',
  selected = undefined,
  type = undefined,
  zIndex = undefined,
  dragging = false,
  dragHandle = undefined,
  xPos = 0,
  yPos = 0,
  isConnectable = undefined
}) => {
  let tops = [];

  if (data.args) {
    if (data.args.length === 1) tops = ['50%'];
    else if (data.args.length === 2) tops = ['30%', '70%'];
    else if (data.args.length === 3) tops = ['20%', '50%', '80%'];
  }

  return (
    <div
      id={data.name}
      className="pure-node"
      style={{ border: `1px solid ${selected ? 'blue' : 'black'}` }}
    >
      {data.args && data.args.map((arg, i) => (
        <Handle
          key={i}
          id={`${i}`}
          type="target"
          position={Position.Left}
          style={{ top: tops[i] }}
        />
      ))}
      <span>{data.label}</span>
      <Handle
        id="__ignore__"
        type="source"
        position={Position.Right}
        style={{ top: '50%' }}
      />
    </div>
  );
};

export default PureNode;
