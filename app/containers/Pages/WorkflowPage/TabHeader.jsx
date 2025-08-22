/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Tabs.css';

const HeaderComponent = ({ saveWorkflow }) => {
	const [workflowName, setWorkflowName] = useState('Name of agent Workflow');
	const [isEditing, setIsEditing] = useState(false);
	const [isSaved, setIsSaved] = useState(false);

	const handleNameChange = (e) => {
		setWorkflowName(e.target.value);
	};

	const toggleEditing = () => {
		setIsEditing(!isEditing);
	};

	const handleSaveClick = () => {
		saveWorkflow();
		setIsSaved(true);
		setTimeout(() => {
			setIsSaved(false);
		}, 3000);
	};

	return (
		<div className='header-container'>
			<div className='back-link'>
				<Link to={'/app/pages/agent'} className='icon-text'>
					<svg
						width='13'
						height='20'
						viewBox='0 0 13 20'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'
					>
						<path
							d='M12.0753 1.77L10.3053 0L0.305298 10L10.3053 20L12.0753 18.23L3.8453 10L12.0753 1.77Z'
							fill='black'
						/>
					</svg>
					Back to Cubes
				</Link>
			</div>
			<div className='workflow-name-container'>
				{isEditing ? (
					<input
						type='text'
						value={workflowName}
						onChange={handleNameChange}
						onBlur={toggleEditing}
						autoFocus
						className='workflow-name-input'
					/>
				) : (
					<span className='workflow-name' onClick={toggleEditing}>
						{workflowName}
					</span>
				)}
				<span className='edit-icon' onClick={toggleEditing}>
					&#9998;
				</span>
			</div>
			<div className='save-button-container'>
				<button className='save-button' onClick={handleSaveClick}>
					{/* <span className="refresh-icon">&#x21bb;</span>  */}
					{isSaved ? 'SAVED' : 'SAVE'}
				</button>
			</div>
		</div>
	);
};

export default HeaderComponent;
