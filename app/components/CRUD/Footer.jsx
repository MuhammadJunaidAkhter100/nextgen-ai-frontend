/* eslint-disable indent */
/* eslint-disable no-tabs */
import React, { useState, useEffect, Fragment } from 'react';
/* eslint-disable  arrow-body-style */
const Footer = ({ list }) => {
	return (
		<footer className='footer'>
			<h3>
				{list.length} List {list.length === 1 ? 'Item' : 'Items'}{' '}
			</h3>
		</footer>
	);
};

export default Footer;
