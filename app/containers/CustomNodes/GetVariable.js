import React, {
  memo, useState, useEffect, useRef
} from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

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

    let newValues = [data.inputValue];
    newValues.push(...Object.keys(data.kwargs).map(key => data.kwargs[key]));

    // Object.keys(data.kwargs).forEach(i => {
    //   console.log(i);
    //   newValues.push(data.kwargs[i]);
    // });

    data.formAction('started', 'getvariable', data.id, newFields, newValues); // , 'textarea', data.inputValue);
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
          top: '10px', left: '-3px', border: 'unset', borderRadius: 'unset', borderTopLeftRadius: '2px', borderBottomLeftRadius: '2px', height: '10px'
        }}
      />
      <Handle
        id="INPUTDATA"
        type="target"
        position={Position.Left}
        style={{ top: '35px' }}
      />
      <div>
        Get Variable: {data.kwargs.variable_name}
      </div>
      {/* <input readOnly id={data.id + '-textarea'} value={value} onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur} style={{
        zIndex: '9999', width: '{inputWidth}px', height: '{inputHeight}px', marginBottom: '10px', marginLeft: '10px'
      }} placeholder="Variable name"/> */}
      <Handle
        id="NEXTNODE"
        type="source"
        position={Position.Right}
        style={{
          zIndex: '1', top: '10px', right: '-3px', border: 'unset', borderRadius: 'unset', borderTopLeftRadius: '2px', borderBottomLeftRadius: '2px', height: '10px'
        }}
      />
      <Handle
        id="e-out"
        type="source"
        position={Position.Right}
        style={{ bottom: '15px' }}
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
