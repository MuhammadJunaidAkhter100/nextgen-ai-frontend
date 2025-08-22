import React, {
  memo, useState, useEffect, useRef
} from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import NodeInput from './NodeInput';
import NodeDatabase from './NodeDatabase';

export default memo(({ data, isConnectable, selected }) => {
  console.log(data);

  data.inputValue;
  let inputWidth = 60;
  let inputHeight = 14;

  const [value, setValue] = useState(data.inputValue);

  const parentRef = useRef(null);

  const handleChange = (e) => {
    // unused since we moved to sidebar (?)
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
    console.log(data);
    console.log(data.inputValue);
    console.log(data.id);
    inputWidth = 200; // Change the input width to 200 on click
    inputHeight = 200; // Change the input width to 200 on click

    let newFields = ['inputValue'];
    newFields.push(...Object.keys(data.kwargs));
    // let newFields = [more !== '' ? 'inputValue, ' + more : 'inputValue'];
    console.log(newFields);

    //     let newFields = ['inputValue'];
    let newValues = [data.inputValue];
    Object.keys(data.kwargs).forEach(i => {
      console.log(i);
      newValues.push(data.kwargs[i]);
    });
    data.formAction('started', 'sleep', data.id, newFields, newValues); // , 'textarea', data.inputValue);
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

    // document.querySelectorAll('[data-id="dndnode_' + data.id + '-SPEAK2-source"]')[0].style.display = 'none';
    // console.log(document.querySelectorAll('[data-id="dndnode_' + data.id + '-SPEAK2-source"]'));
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
              <span className='node-icon'></span>
              <span className='node-label-title'>Sleep</span>
            </div>
            <span>
              <svg width="15" height="19" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.1713 2.40503H13.9213V2.90503H1.42126V2.40503H4.17126H4.48192L4.70159 2.18536L5.48193 1.40503H9.86061L10.6409 2.18536L10.8606 2.40503H11.1713ZM3.67126 17.905C2.98548 17.905 2.42126 17.3408 2.42126 16.655V5.40503H12.9213V16.655C12.9213 17.3408 12.3571 17.905 11.6713 17.905H3.67126Z" stroke="#808080" stroke-opacity="0.55" stroke-width="1.5"/>
              </svg>
            </span>
          </div>
          <div className='node-buttons'>
            <button>Finished</button>
          </div>
        </div>
      </div>
      <Handle
        id="NEXTNODE"
        type="source"
        position={Position.Right}
        style={{
          zIndex: '1', top: '85px', right: '-3px', border: 'unset', borderRadius: 'unset', borderTopLeftRadius: '2px', borderBottomLeftRadius: '2px', height: '10px'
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
