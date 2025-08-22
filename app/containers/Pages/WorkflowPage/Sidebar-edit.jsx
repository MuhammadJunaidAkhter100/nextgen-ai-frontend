/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useState, useEffect, useRef } from 'react';
import TextField from '@mui/material/TextField';
import './index.css';

const NodeEditor = (params) => {
	const [formFields, setFormFields] = useState([]);
	const [formValues, setFormValues] = useState({});
	const parentRef = useRef(null);

	const getFieldPlaceholder = (nodeType, field, index) => {
		switch (nodeType.trim()) {
			case 'getvariable':
				return index === 0 ? 'Variable name' : field;
			case 'setvariable':
				return index === 0 ? 'Variable name' : field;
			case 'transfer':
				return index === 0 ? 'Initial Question' : field;
			case 'smarttransfer':
				return index === 0 ? 'Initial Question' : field;
			case 'speakandtransfer':
				return index === 0 ? 'Speaking Text' : field;
			case 'twiliospeak':
				return index === 0 ? 'TTS Content' : field;
			case 'sleep':
				return index === 0 ? 'Sleep Time' : field;
			case 'askquestion':
				return index === 0 ? 'Prompt' : field;
			case 'evaluate':
				return index === 0 ? 'Prompt' : field;
			case 'aiprompt':
				return index === 0 ? 'Prompt' : field;
			case 'send_dtmf':
				return index === 0 ? 'Digits' : field;
			default:
				return 'Generic Placeholder';
		}
	};

	useEffect(() => {
		if (params?.options.nodeType && params?.options.nodeType !== '') {
			const fields = params.formData.fields || [];
			const values = params.formData.values || [];

			const updatedFormFields = fields.map((field, index) => ({
				name: field,
				value: values[index] !== 'undefined' ? values[index] : '',
				placeholder: getFieldPlaceholder(params.options.nodeType, field, index),
				type: field === 'inputValue' ? 'textarea' : 'input',
			}));

			setFormFields(updatedFormFields);
			setFormValues(
				values.reduce((acc, val, index) => {
					acc[fields[index]] = val !== 'undefined' ? val : '';
					return acc;
				}, {})
			);
		}
	}, [params]);

	const handleSubmit = (event) => {
		event.preventDefault();
		const fields = formFields.map((field) => field.name);
		const values = formFields.map((field) => formValues[field.name]);

		params.formAction(
			'submitted',
			params.options.nodeType,
			params.options.nodeID,
			fields,
			values
		);

		const dialog = document.querySelector('#dialog');
		dialog.className = 'hide';
		dialog.style.display = 'none';
		dialog.style.width = '0px';
		dialog.style.padding = '0';
	};

	const handleChange = (event) => {
		const { name, value } = event.target;
		setFormValues((prevValues) => ({
			...prevValues,
			[name]: value,
		}));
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
	};

	return (
		<aside id='dialog' className='editaside'>
			<div style={params?.style} className='section'>
				<div className='editheader'>
					{nodeTitles[params?.options?.nodeType] || 'Nodes'}
				</div>
				<div className='editbody'>
					<form className='editform' onSubmit={handleSubmit} method='post'>
						<div className='editattr'>
							{formFields.map((field, index) =>
								field.type === 'textarea' ? (
									<div className='edit-field'>
										<span>{field.name}</span>
										<textarea
											key={index}
											name={field.name}
											value={formValues[field.name] || ''}
											placeholder={field.placeholder}
											rows='10'
											cols='33'
											onChange={handleChange}
										/>
									</div>
								) : (
									<div className='edit-field'>
										<span>{field.name}</span>
										{/* <input
                      key={index}
                      type={field.name === 'inputValue' ? 'hidden' : 'text'}
                      name={field.name}
                      value={formValues[field.name] || ''}
                      placeholder={field.placeholder}
                      onChange={handleChange}
                    /> */}
										<TextField
											inputProps={{ 'aria-label': 'Without label' }}
											id='outlined-start-adornment'
											placeholder='http://domainname.com'
											InputProps={{
												endAdornment: (
													<InputAdornment position='end'>
														<LinkIcon />
													</InputAdornment>
												),
											}}
											sx={{
												'& .MuiOutlinedInput-root': {
													borderRadius: '8px',
												},
											}}
										/>
									</div>
								)
							)}
						</div>
						<div className='parent'>
							<input id='submit' type='submit' />
							&nbsp;
							<input
								id='cancel'
								type='button'
								value='Cancel'
								onClick={handleBlur}
							/>
						</div>
					</form>
				</div>
			</div>
		</aside>
	);
};

export default NodeEditor;
