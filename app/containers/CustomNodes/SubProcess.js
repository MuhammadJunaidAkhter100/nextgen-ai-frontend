import React, { memo, useState, useEffect } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import NodeInput from './NodeInput';
import NodeDatabase from './NodeDatabase';

export default memo(({ data, isConnectable, selected }) => {
  console.log(data);

  data.inputValue;
  let inputWidth = 50;
  let inputHeight = 14;

  const [value, setValue] = useState(data.inputValue);
  const handleChange = (e) => {
    setValue(e.target.value);
    data.inputValue = e.target.value;
  };
  // function handleFocus() {
  //   console.log(data.id);
  //   inputWidth = 200; // Change the input width to 200 on click
  //   inputHeight = 200; // Change the input width to 200 on click
  //   // document.querySelectorAll('[data-id="dndnode_' + data.id + '-SPEAK2-source"]')[0].style.display = 'none';
  //   console.log(document.querySelectorAll('[data-id="dndnode_' + data.id + '-SPEAK2-source"]'));
  // }
  const handleFocus = (e) => {
    console.log(data.id);
    inputWidth = 200; // Change the input width to 200 on click
    inputHeight = 200; // Change the input width to 200 on click
    // document.querySelectorAll('[data-id="dndnode_' + data.id + '-SPEAK2-source"]')[0].style.display = 'none';
    // console.log(document.querySelectorAll('[data-id="dndnode_' + data.id + '-SPEAK2-source"]'));
    let outlinerow = document.getElementById(data.id + '-outlinerow');
    if (outlinerow) {
      outlinerow.classList.remove('outlinerow');
      outlinerow.classList.add('highlightoutlinerow');
    }
  };
  function handleBlur() {
    let outlinerow = document.getElementById(data.id + '-outlinerow');
    if (outlinerow) {
      outlinerow.classList.remove('highlightoutlinerow');
      outlinerow.classList.add('outlinerow');
    }

    inputWidth = 50; // Change the input width to 200 on click
    inputHeight = 14; // Change the input width to 200 on click
    // document.querySelectorAll('[data-id="dndnode_' + data.id + '-SPEAK2-source"]')[0].style.display = 'block';
  }

  useEffect(() => {
    console.log('selected:' + selected);
    if (selected) {
      handleFocus();
    } else {
      handleBlur();
    }
  }, [selected]);

  // data.setData('data');
  return (
    <div id={data.id + '-outlinerow'} className="outlinerow" >
      <Handle
        id="e-in"
        type="target"
        position={Position.Left}
        style={{
          top: '30px', left: '-3px', border: 'unset', borderRadius: 'unset', borderTopLeftRadius: '2px', borderBottomLeftRadius: '2px', height: '10px'
        }}
      />
      <Handle
        id="INPUTDATA"
        type="target"
        position={Position.Left}
        style={{ top: '80px' }}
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
          <div className='node-label' onFocus={handleFocus} onBlur={handleBlur}>
            <div className='node-icon-title'>
              <span className='node-icon'>
                <svg width="15" height="20" viewBox="0 0 15 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.34381 12.7788C9.00381 12.7788 10.3338 11.4388 10.3338 9.77881L10.3438 3.77881C10.3438 2.11881 9.00381 0.778809 7.34381 0.778809C5.68381 0.778809 4.34381 2.11881 4.34381 3.77881V9.77881C4.34381 11.4388 5.68381 12.7788 7.34381 12.7788ZM12.6438 9.77881C12.6438 12.7788 10.1038 14.8788 7.34381 14.8788C4.58381 14.8788 2.04381 12.7788 2.04381 9.77881H0.343811C0.343811 13.1888 3.06381 16.0088 6.34381 16.4988V19.7788H8.34381V16.4988C11.6238 16.0188 14.3438 13.1988 14.3438 9.77881H12.6438Z" fill="#3F51B5"/>
                </svg>
              </span>
              <span className='node-label-title'>Subprocess Name</span>
            </div>
            <span>
              <svg width="15" height="19" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.1713 2.40503H13.9213V2.90503H1.42126V2.40503H4.17126H4.48192L4.70159 2.18536L5.48193 1.40503H9.86061L10.6409 2.18536L10.8606 2.40503H11.1713ZM3.67126 17.905C2.98548 17.905 2.42126 17.3408 2.42126 16.655V5.40503H12.9213V16.655C12.9213 17.3408 12.3571 17.905 11.6713 17.905H3.67126Z" stroke="#808080" stroke-opacity="0.55" stroke-width="1.5"/>
              </svg>
            </span>
          </div>
          <div className='node-buttons'>
            <textarea value={value} onChange={handleChange} style={{
              zIndex: '9999', width: '{inputWidth}px', height: '{inputHeight}px', marginBottom: '10px', marginLeft: '10px'
            }} placeholder=""/>
          </div>
        </div>
      </div>
      <Handle
        id="NEXTNODE"
        type="source"
        position={Position.Right}
        style={{
          zIndex: '1', top: '31px', right: '-3px', border: 'unset', borderRadius: 'unset', borderTopLeftRadius: '2px', borderBottomLeftRadius: '2px', height: '10px'
        }}
      />
    </div>
  );
}
// onFocus={handleFocus.bind(this)} onBlur={handleBlur} onChange={() => console.log(data.inputValue)}
// "label": "start",
// "category": "flow",
// "type": "START",
// "function": "__ignore__",
// "kwargs": {
//     "variable_name": ""
// }
);
