/* eslint-disable  arrow-body-style */
/* eslint-disable object-curly-newline */
/* eslint-disable indent */
/* eslint-disable no-tabs */

import React, { useRef, useState, useEffect, Fragment } from 'react';
const AddList = ({ newItem, setNewItem, handleSubmit }) => {
	const agentnameRef = useRef();
	const phoneRef = useRef();

	return (
		<form className='addForm' onSubmit={handleSubmit}>
			<label htmlFor='addAgent'>Add Agent</label>&nbsp;
			<input
				type='text'
				id='addAgent'
				autoFocus
				ref={agentnameRef}
				placeholder='Agent Name'
				required
				value={newItem}
				onChange={(e) => setNewItem(e.target.value)}
			/>
			&nbsp;
			<input
				type='text'
				id='addPhone'
				autoFocus
				ref={phoneRef}
				placeholder='Phone Number'
				required
				value={newItem}
				onChange={(e) => setNewItem(e.target.value)}
			/>
			&nbsp;
			<button
				type='submit'
				aria-label='Add Agent'
				onClick={() => agentnameRef.current.focus()}
			>
				<h3>+</h3>
			</button>
		</form>
	);
};

export default AddList;
