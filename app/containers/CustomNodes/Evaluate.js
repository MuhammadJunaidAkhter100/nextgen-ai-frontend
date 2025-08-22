import React, {
  memo, useState, useEffect, useRef
} from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import NodeInput from './NodeInput';
import NodeDatabase from './NodeDatabase';

export default memo(({ data, isConnectable, selected }) => {
  console.log(data);

  // data.inputValue;
  let inputWidth = 60;
  let inputHeight = 14;

  const [value, setValue] = useState(data.inputValue);
  const [height, setHeight] = useState(null);
  const [width, setWidth] = useState(null);

  const parentRef = useRef(null);

  const handleChange = (e) => {
    // unused since we moved to sidebar (?)
    console.log('handlechange');
    console.log(e.target.value);
    setValue(e.target.value);
    data.inputValue = e.target.value;

    // } else if (data.inputValue) {
    //   setValue(data.inputValue);
    // }
  };

  const handleFocus = (e) => {
    console.log(e);
    console.log(data);
    console.log(data.inputValue);
    console.log(data.formAction);
    // console.log(data.kwargs);
    // if (Object.keys(data.kwargs).length > 0) {
    //   more = Object.keys(data.kwargs).map(key => `'${key}'`).join(', ');
    //   // console.log(Object.keys(data.kwargs).map(key => `'${key}'`).join(', '));
    // }
    let newFields = ['inputValue'];
    newFields.push(...Object.keys(data.kwargs));
    let newValues = [data.inputValue];
    // console.log(newValues);
    newValues.push(...Object.keys(data.kwargs).map(key => data.kwargs[key]));
    console.log(newFields);
    console.log(newValues);

    data.formAction('started', 'evaluate', data.id, newFields, newValues); // , 'textarea', data.inputValue);
    // inputWidth = 200; // Change the input width to 200 on click
    // inputHeight = 200; // Change the input width to 200 on click
    // setWidth(inputWidth);
    // setHeight(inputHeight);
    // document.querySelectorAll('[data-id="' + data.id + '-SPEAK2-source"]')[0].style.display = 'none';

    document.querySelector('#dialog').className = 'open';
    document.querySelector('#dialog').style.display = 'block';
    document.querySelector('#dialog').style.width = '250px';
    document.querySelector('#dialog').style.padding = '15px 10px';
    document.getElementsByClassName('editbody')[0].style.height = '600px';

    let outlinerow = document.getElementById(data.id + '-outlinerow');
    if (outlinerow) {
      outlinerow.classList.remove('outlinerow');
      outlinerow.classList.add('highlightoutlinerow');
    }
  };
  function handleBlur() {
    console.log('blur');
    let outlinerow = document.getElementById(data.id + '-outlinerow');
    if (outlinerow) {
      outlinerow.classList.remove('highlightoutlinerow');
      outlinerow.classList.add('outlinerow');
    }
    // document.querySelector('#dialog').className = 'hide';
    // document.querySelector('#dialog').style.display = 'none';
    // document.querySelector('#dialog').style.width = '0px';
    // document.querySelector('#dialog').style.padding = '0';
  }

  useEffect(() => {
    // update ReactFlow node content here.
    let nodefield = document.getElementById(data.id + '-textarea');
    console.log('start updating inputValue');
    if (nodefield) {
      console.log('updating inputValue');
      setValue(data.text);
      data.inputValue = data.text;
    }
  }, [data.text]);

  useEffect(() => {
    // cleaning up formAction parameters so they work.
    if (parentRef.current) {
      parentRef.current.addEventListener('click', data.formAction);
    }

    return () => {
      if (parentRef.current) {
        parentRef.current.removeEventListener('click', data.formAction);
      }
    };
  }, [data.formAction]);

  useEffect(() => {
    console.log('selected:' + selected);
    if (selected) {
      handleFocus();
    } else {
      handleBlur();
    }
  }, [selected]);

  // function handleBlur() {
  //   inputWidth = 60; // Change the input width to 200 on click
  //   inputHeight = 14; // Change the input width to 200 on click
  //   // document.querySelectorAll('[data-id="dndnode_' + data.id + '-SPEAK2-source"]')[0].style.display = 'block';
  // }
  // data.setData('data');
  return (
    <div id={data.id + '-outlinerow'} className="outlinerow" >
      <Handle
        id="PREVNODE"
        type="target"
        position={Position.Left}
        style={{ top: '40px' }}
      />
      <Handle
        id="INPUTDATA"
        type="target"
        position={Position.Left}
        style={{ top: '115px' }}
      />
      <div className='node-actions'>
        <div className='node-data-connectors'>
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
                <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.9338 6.23503L8.34381 12.825L4.75381 9.24503L3.34381 10.655L8.34381 15.655L16.3438 7.65503L14.9338 6.23503ZM10.3438 0.655029C4.82381 0.655029 0.343811 5.13503 0.343811 10.655C0.343811 16.175 4.82381 20.655 10.3438 20.655C15.8638 20.655 20.3438 16.175 20.3438 10.655C20.3438 5.13503 15.8638 0.655029 10.3438 0.655029ZM10.3438 18.655C5.92381 18.655 2.34381 15.075 2.34381 10.655C2.34381 6.23503 5.92381 2.65503 10.3438 2.65503C14.7638 2.65503 18.3438 6.23503 18.3438 10.655C18.3438 15.075 14.7638 18.655 10.3438 18.655Z" fill="#3F51B5"/>
                </svg>
              </span>
              <span className='node-label-title'>
                Evaluate
              </span>
            </div>
            <span>
              <svg width="15" height="19" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.1713 2.40503H13.9213V2.90503H1.42126V2.40503H4.17126H4.48192L4.70159 2.18536L5.48193 1.40503H9.86061L10.6409 2.18536L10.8606 2.40503H11.1713ZM3.67126 17.905C2.98548 17.905 2.42126 17.3408 2.42126 16.655V5.40503H12.9213V16.655C12.9213 17.3408 12.3571 17.905 11.6713 17.905H3.67126Z" stroke="#808080" stroke-opacity="0.55" stroke-width="1.5"/>
              </svg>
            </span>
          </div>
          <div className='node-buttons'>
            <button>True</button>
            <button>False</button>
          </div>
        </div>
      </div>
      {/* <input readOnly id={data.id + '-textarea'} value={value} onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur} style={{
        zIndex: '9999', width: '{inputWidth}px', height: '{inputHeight}px', marginBottom: '10px', marginLeft: '10px'
      }} placeholder="Variable name"/> */}
      <Handle
        id="NEXTNODE"
        type="source"
        position={Position.Right}
        style={{ top: '50%' }}
      />
      <Handle
        id="ALTNODE"
        type="source"
        position={Position.Right}
        style={{ top: '135px' }}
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
