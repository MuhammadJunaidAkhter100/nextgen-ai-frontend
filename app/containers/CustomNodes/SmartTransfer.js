/* eslint-disable camelcase, eqeqeq */
import React, {
  memo, useState, useEffect, useRef
} from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import NodeInput from './NodeInput';
import NodeDatabase from './NodeDatabase';

export default memo(({ data, isConnectable, selected }) => {
  console.log('Smart Transfer');
  // console.log(data);
  console.log(data);

  data.inputValue;
  data.formAction;
  let inputWidth = 100;
  let inputHeight = 30;

  const [value, setValue] = useState(data.inputValue);
  const [height, setHeight] = useState(null);
  const [width, setWidth] = useState(null);

  const parentRef = useRef(null);

  // useEffect(() => {
  //   let nodefield = document.getElementById(data.id + '-textarea');
  //   if (nodefield) {
  //     nodefield.value = data.inputValue;
  //   }
  // }, [data]);

  useEffect(() => {
    // update ReactFlow node content here.
    let nodefield = document.getElementById(data.id + '-textarea');
    console.log('start updating inputValue');
    console.log(data.text);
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

  // useEffect(() => {
  //   setWidth(inputWidth);
  //   setHeight(inputHeight);
  // }, []);

  const handleClick = (e) => {
    console.log('here');
  };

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

    data.formAction('started', 'smarttransfer', data.id, newFields, newValues); // , 'textarea', data.inputValue);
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
    console.log('selected:' + selected);
    if (selected) {
      handleFocus();
    } else {
      handleBlur();
    }
  }, [selected]);

  // data.setData('data');
  const style = {
    zIndex: '9999', width, height, marginBottom: '10px', marginLeft: '10px', marginRight: '10px'
  };
  // console.log(style);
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
                <svg width="15" height="20" viewBox="0 0 15 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.34381 12.7788C9.00381 12.7788 10.3338 11.4388 10.3338 9.77881L10.3438 3.77881C10.3438 2.11881 9.00381 0.778809 7.34381 0.778809C5.68381 0.778809 4.34381 2.11881 4.34381 3.77881V9.77881C4.34381 11.4388 5.68381 12.7788 7.34381 12.7788ZM12.6438 9.77881C12.6438 12.7788 10.1038 14.8788 7.34381 14.8788C4.58381 14.8788 2.04381 12.7788 2.04381 9.77881H0.343811C0.343811 13.1888 3.06381 16.0088 6.34381 16.4988V19.7788H8.34381V16.4988C11.6238 16.0188 14.3438 13.1988 14.3438 9.77881H12.6438Z" fill="#3F51B5"/>
                </svg>
              </span>
              <span className='node-label-title'>Smart Transfer</span>
            </div>
            <span>
              <svg width="15" height="19" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.1713 2.40503H13.9213V2.90503H1.42126V2.40503H4.17126H4.48192L4.70159 2.18536L5.48193 1.40503H9.86061L10.6409 2.18536L10.8606 2.40503H11.1713ZM3.67126 17.905C2.98548 17.905 2.42126 17.3408 2.42126 16.655V5.40503H12.9213V16.655C12.9213 17.3408 12.3571 17.905 11.6713 17.905H3.67126Z" stroke="#808080" stroke-opacity="0.55" stroke-width="1.5"/>
              </svg>
            </span>
          </div>
          <div className='node-buttons'>
            <button>Transferred</button>
            <button>Failed</button>
          </div>
        </div>
      </div>
      {/* onChange={handleChange} */}
      <Handle
        id="NEXTNODE"
        type="source"
        position={Position.Right}
        style={{
          zIndex: '1', top: '85px', right: '-3px', border: 'unset', borderRadius: 'unset', borderTopLeftRadius: '2px', borderBottomLeftRadius: '2px', height: '10px'
        }}
      />
      <Handle
        id="ALTNODE"
        type="source"
        position={Position.Right}
        style={{
          zIndex: '1', top: '135px', right: '-3px', border: 'unset', borderRadius: 'unset', borderTopLeftRadius: '2px', borderBottomLeftRadius: '2px', height: '10px'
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
