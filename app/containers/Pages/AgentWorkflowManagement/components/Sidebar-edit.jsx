import React, { useState, useEffect, useRef } from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import LinkIcon from '@mui/icons-material/Link';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import './Builder.css';

const NodeEditor = (params) => {
  const [formFields, setFormFields] = useState([]);
  const [formValues, setFormValues] = useState({});
  const [headerFields, setHeaderFields] = useState([{ key: '', value: '' }]);
  const [queryFields, setQueryFields] = useState([{ key: '', value: '' }]);
  const [responseFields, setResponseFields] = useState([{ key: '', value: '' }]);
  const parentRef = useRef(null);

  const getFieldPlaceholder = (nodeType, field, index) => {
    switch (nodeType.trim()) {
      case 'getvariable': return index === 0 ? 'Variable name' : field;
      case 'setvariable': return index === 0 ? 'Variable name' : field;
      case 'transfer': return index === 0 ? 'Initial Question' : field;
      case 'smarttransfer': return index === 0 ? 'Initial Question' : field;
      case 'speakandtransfer': return index === 0 ? 'Speaking Text' : field;
      case 'twiliospeak': return index === 0 ? 'TTS Content' : field;
      case 'sleep': return index === 0 ? 'Sleep Time' : field;
      case 'askquestion': return index === 0 ? 'Prompt' : field;
      case 'aiprompt': return index === 0 ? 'Prompt' : field;
      case 'send_dtmf': return index === 0 ? 'Digits' : field;
      case 'evaluate': return index === 0 ? 'Prompt' : field;
      case 'textmessage': return index === 0 ? 'Message' : field;
      default: return 'Generic Placeholder';
    }
  };

  useEffect(() => {
    if (params?.options.nodeType && params?.options.nodeType !== '') {
      const fields = params.formData.fields || [];
      const values = params.formData.values || [];

      const updatedFormFields = fields.map((field, index) => ({
        name: field,
        value: values[index] !== 'undefined' && values[index] !== 'null' ? values[index] : '',
        placeholder: getFieldPlaceholder(params.options.nodeType, field, index),
        type: field === 'inputValue' ? 'textarea' : 'input'
      }));

      setFormFields(updatedFormFields);
      setFormValues(values.reduce((acc, val, index) => {
        acc[fields[index]] = val !== 'undefined' && val !== 'null' ? val : '';
        return acc;
      }, {}));

      // Initialize headers and query params if they exist in values
      if (values[5]) {
        try {
          const headers = values[5];
          setHeaderFields(headers.map(h => ({ key: h.key, value: h.value })));
        } catch (e) {
          setHeaderFields([{ key: '', value: '' }]);
        }
      }

      if (values[6]) {
        try {
          const params = values[6];
          setQueryFields(params.map(p => ({ key: p.key, value: p.value })));
        } catch (e) {
          setQueryFields([{ key: '', value: '' }]);
        }
      }

      if (values[7]) {
        try {
          const responses = values[7];
          setResponseFields(responses.map(r => ({ key: r.key, value: r.value })));
        } catch (e) {
          setResponseFields([{ key: '', value: '' }]);
        }
      }
    }
  }, [params]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const fields = formFields.map(field => field.name);
    const values = formFields.map(field => {
      if (field.name === 'headers') {
        return headerFields;
      }
      if (field.name === 'query_parameters') {
        return queryFields;
      }
      if (field.name === 'response_identifier') {
        return responseFields;
      }
      return formValues[field.name];
    });

    params.formAction('submitted', params.options.nodeType, params.options.nodeID, fields, values);

    const dialog = document.querySelector('#dialog');
    dialog.className = 'hide';
    dialog.style.display = 'none';
    dialog.style.width = '0px';
    dialog.style.padding = '0';
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues(prevValues => ({
      ...prevValues,
      [name]: value
    }));
  };

  const handleHeaderChange = (index, field, value) => {
    const newFields = [...headerFields];
    newFields[index][field] = value;
    setHeaderFields(newFields);
  };

  const handleQueryChange = (index, field, value) => {
    const newFields = [...queryFields];
    newFields[index][field] = value;
    setQueryFields(newFields);
  };

  const handleResponseChange = (index, field, value) => {
    const newFields = [...responseFields];
    newFields[index][field] = value;
    setResponseFields(newFields);
  };

  const addHeaderField = () => {
    setHeaderFields([...headerFields, { key: '', value: '' }]);
  };

  const addQueryField = () => {
    setQueryFields([...queryFields, { key: '', value: '' }]);
  };

  const addResponseField = () => {
    setResponseFields([...responseFields, { key: '', value: '' }]);
  };

  const removeHeaderField = (index) => {
    const newFields = headerFields.filter((_, idx) => idx !== index);
    setHeaderFields(newFields);
  };

  const removeQueryField = (index) => {
    const newFields = queryFields.filter((_, idx) => idx !== index);
    setQueryFields(newFields);
  };

  const removeResponseField = (index) => {
    const newFields = responseFields.filter((_, idx) => idx !== index);
    setResponseFields(newFields);
  };

  const handleBlur = () => {
    const dialog = document.querySelector('#dialog');
    dialog.className = 'hide';
    dialog.style.display = 'none';
    dialog.style.width = '0px';
    dialog.style.padding = '0';
  };

  const nodeTitles = {
    speakandtransfer: 'Speak & Transfer',
    aiprompt: 'AI Prompt',
    askquestion: 'Ask Question',
    smarttransfer: 'Smart Transfer',
    transfer: 'Transfer',
    getvariable: 'Get Variable',
    setvariable: 'Set Variable',
    twiliospeak: 'Twilio Speak',
    sleep: 'Sleep',
    evaluate: 'Evaluate',
    send_dtmf: 'Send DTMF',
    webhook: 'Webhook'
  };

  return (
    <aside id="dialog" className="editaside">
      <div style={params?.style} className="section">
        <div className="editheader">{nodeTitles[params?.options?.nodeType] || 'Nodes'}</div>
        <div className="editbody">
          <form className='editform' onSubmit={handleSubmit} method='post'>
            <div className='editattr'>
              {formFields.map((field, index) => {
                if (field.name === 'headers') {
                  return (
                    <div key={index} className='edit-field'>
                      <p style={{
                        fontSize: '16px',
                        fontWeight: 500,
                        marginTop: '13px',
                      }}>Headers</p>
                      {headerFields.map((header, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                          <TextField
                            placeholder="Key"
                            value={header.key}
                            onChange={(e) => handleHeaderChange(idx, 'key', e.target.value)}
                            variant="outlined"
                            size="small"
                          />
                          <TextField
                            placeholder="Value"
                            value={header.value}
                            onChange={(e) => handleHeaderChange(idx, 'value', e.target.value)}
                            variant="outlined"
                            size="small"
                          />
                          <button type="button" onClick={() => removeHeaderField(idx)} style={{ display: 'flex', alignItems: 'center' }}>
                            <RemoveCircleOutlineIcon />
                          </button>
                        </div>
                      ))}
                      <button type="button" onClick={addHeaderField} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <AddCircleOutlineIcon /> Add Header
                      </button>
                    </div>
                  );
                }
                
                if (field.name === 'query_parameters') {
                  return (
                    <div key={index} className='edit-field'>
                      <p style={{
                        fontSize: '16px',
                        fontWeight: 500,
                        marginTop: '13px',
                      }}>Query Parameters</p>
                      {queryFields.map((param, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                          <TextField
                            placeholder="Key"
                            value={param.key}
                            onChange={(e) => handleQueryChange(idx, 'key', e.target.value)}
                            variant="outlined"
                            size="small"
                          />
                          <TextField
                            placeholder="Value"
                            value={param.value}
                            onChange={(e) => handleQueryChange(idx, 'value', e.target.value)}
                            variant="outlined"
                            size="small"
                          />
                          <button type="button" onClick={() => removeQueryField(idx)} style={{ display: 'flex', alignItems: 'center' }}>
                            <RemoveCircleOutlineIcon />
                          </button>
                        </div>
                      ))}
                      <button type="button" onClick={addQueryField} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <AddCircleOutlineIcon /> Add Parameter
                      </button>
                    </div>
                  );
                }

                if (field.name === 'response_identifier') {
                  return (
                    <div key={index} className='edit-field'>
                      <p style={{
                        fontSize: '16px',
                        fontWeight: 500,
                        marginTop: '13px',
                      }}>Response Identifier</p>
                      {responseFields.map((response, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                          <TextField
                            placeholder="Key"
                            value={response.key}
                            onChange={(e) => handleResponseChange(idx, 'key', e.target.value)}
                            variant="outlined"
                            size="small"
                          />
                          <button type="button" onClick={() => removeResponseField(idx)} style={{ display: 'flex', alignItems: 'center' }}>
                            <RemoveCircleOutlineIcon />
                          </button>
                        </div>
                      ))}
                      <button type="button" onClick={addResponseField} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <AddCircleOutlineIcon /> Add Response Identifier
                      </button>
                    </div>
                  );
                }

                return field.type === 'textarea' ? (
                  <div key={index} className='edit-field'>
                    <span>{field.name}</span>
                    <TextField
                      name={field.name}
                      value={formValues[field.name] || ''}
                      placeholder={field.placeholder}
                      onChange={handleChange}
                      multiline
                      rows={10}
                      fullWidth
                      variant="outlined"
                    />
                  </div>
                ) : (
                  <div key={index} className='edit-field'>
                    <p style={{
                      fontSize: '16px',
                      fontWeight: 500,
                      marginTop: '13px',
                    }}>{field.name.split('-')[0]} {field.name.split('-')[1]}</p>
                    <TextField
                      type={field.name === 'inputValue' ? 'hidden' : 'text'}
                      name={field.name}
                      value={formValues[field.name] || ''}
                      placeholder={field.placeholder}
                      onChange={handleChange}
                      variant="outlined"
                      fullWidth
                    />
                  </div>
                );
              })}
            </div>
            <div className='parent'>
              <input id='submit' type='submit' />&nbsp;
              <input id='cancel' type='button' value='Cancel' onClick={handleBlur} />
            </div>
          </form>
        </div>
      </div>
    </aside>
  );
};

export default NodeEditor;
