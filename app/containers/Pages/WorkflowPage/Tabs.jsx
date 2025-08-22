/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useState } from 'react';
import './Tabs.css';

const TabsComponent = () => {
	const [activeTab, setActiveTab] = useState('Builder');
	const [isPublished, setIsPublished] = useState(false);

	const handleTabClick = (tabName) => {
		setActiveTab(tabName);
	};

	const handlePublishToggle = () => {
		setIsPublished(!isPublished);
	};

	return (
		<div className='tabs-container'>
			<div className='tabs'>
				<div
					className={`tab ${activeTab === 'Builder' ? 'active' : ''}`}
					onClick={() => handleTabClick('Builder')}
				>
					Builder
				</div>
				<div
					className={`tab ${activeTab === 'Settings' ? 'active' : ''}`}
					onClick={() => handleTabClick('Settings')}
				>
					Settings
				</div>
				<div
					className={`tab ${
						activeTab === 'Enrollment History' ? 'active' : ''
					}`}
					onClick={() => handleTabClick('Enrollment History')}
				>
					Enrollment History
				</div>
				<div
					className={`tab ${activeTab === 'Execution logs' ? 'active' : ''}`}
					onClick={() => handleTabClick('Execution logs')}
				>
					Execution logs
				</div>
			</div>
			<div className='actions'>
				<button className='test-workflow-button'>TEST WORKFLOW</button>
				<div className='toggle-container'>
					<span>{isPublished ? 'Published' : 'Draft'}</span>
					<label className='switch'>
						<input
							type='checkbox'
							checked={isPublished}
							onChange={handlePublishToggle}
						/>
						<span className='slider round'></span>
					</label>
				</div>
			</div>
		</div>
	);
};

export default TabsComponent;
