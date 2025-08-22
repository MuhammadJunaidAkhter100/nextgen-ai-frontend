/* eslint-disable no-confusing-arrow */
/* eslint-disable operator-linebreak */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable  no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return */
/* eslint-disable object-curly-newline */
/* eslint-disable no-tabs */
/* eslint-disable indent */

import React, { useState, useEffect, Fragment } from 'react';
import PropTypes from 'prop-types';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import useStyles from 'enl-components/Tables/tableStyle-jss';

import Content from '../../../Components/CRUD/Content';
import Footer from '../../../Components/CRUD/Footer';
import Top from '../../../Components/CRUD/Top';
import AddList from '../../../Components/CRUD/AddList';
// import request from '../../../Components/CRUD/Request';

const CrudForm = () => {
	const API_URL = 'http://localhost:5001/api/agent';

	const [list, setList] = useState([]);
	const [newItem, setNewItem] = useState('');
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await fetch(API_URL);

				if (!response.ok) throw Error('Error Message');

				const listItem = await response.json();

				setList(listItem);

				setError(null);
			} catch (theerror) {
				console.log(theerror);
			}
		};

		fetchData();
	}, []);

	// Add new Item to the list

	const addItems = async (item) => {
		const id = list.length ? list[list.length - 1].id + 1 : 1;

		const theNewItem = {
			id,
			checked: false,
			item,
		};

		const listItem = [...list, theNewItem];

		setList(listItem);

		const postOptions = {
			method: 'POST',
			headers: {
				'content-Type': 'application/json',
			},
			body: JSON.stringify(theNewItem),
		};

		fetch(API_URL, postOptions)
			.then((response) => response.json())
			.then((data) => {
				console.log(data);
				setError(data);
			})
			.catch((err) => {
				console.error('Error:', err);
			}); // const result = await request(API_URL, postOptions);
		// if (result) setError(result);
	};

	//  Create a function to update the checked property

	const handleCheck = async (id) => {
		const listItem = list.map((item) =>
			item.id === id
				? {
						...item,
						checked: !item.checked,
				  }
				: item
		);

		setList(listItem);

		const myitem = listItem.filter((thelist) => thelist.id === id);

		const updateOptions = {
			method: 'PATCH',

			headers: {
				'content-Type': 'application/json',
			},

			body: JSON.stringify({
				checked: myitem[0].checked,
			}),
		};

		const reqUrl = `${API_URL}/${id}`;

		fetch(reqUrl, updateOptions)
			.then((response) => response.json())
			.then((data) => {
				console.log(data);
				setError(data);
			})
			.catch((err) => {
				console.error('Error:', err);
			}); // const result = await request(API_URL, postOptions);

		//     const result = await request(reqUrl, updateOptions);
		//
		//     if (result) setError(result);
	};

	//  create a function to delete an item

	const handleDelete = async (id) => {
		const listItem = list.filter((item) => item.id !== id);

		setList(listItem);

		const deleteOptions = {
			method: 'DELETE',
		};

		const reqUrl = `${API_URL}/${id}`;

		fetch(reqUrl, deleteOptions)
			.then((response) => response.json())
			.then((data) => {
				console.log(data);
				setError(data);
			})
			.catch((err) => {
				console.error('Error:', err);
			}); // const result = await request(API_URL, postOptions);

		// const result = await request(reqUrl, deleteOptions);

		// if (result) setError(result);
	};

	//  create a function to prevent default submit action

	const handleSubmit = (e) => {
		e.preventDefault();
		addItems(newItem);
		setNewItem('');
	};

	let id = 0;

	function createData(name, calories, fat, carbs, protein) {
		id += 1;
		return {
			id,
			name,
			calories,
			fat,
			carbs,
			protein,
		};
	}

	const data = [
		createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
		createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
		createData('Eclair', 262, 16.0, 24, 6.0),
		createData('Cupcake', 305, 3.7, 67, 4.3),
		createData('Gingerbread', 356, 16.0, 49, 3.9),
	];
	const { classes, cx } = useStyles();
	return (
		<>
			<div className='App'>
				<Top />
				<AddList
					newItem={newItem}
					setNewItem={setNewItem}
					handleSubmit={handleSubmit}
				/>
				<Content
					list={list}
					handleCheck={handleCheck}
					handleDelete={handleDelete}
				/>
				<Footer list={list} />
			</div>
			<Fragment>
				<Toolbar className={classes.toolbar}>
					<div className={classes.title}>
						<Typography className={classes.title} variant='h6'>
							Nutrition
						</Typography>
					</div>
				</Toolbar>
				<div className={classes.rootTable}>
					<Table className={cx(classes.table, classes.stripped)}>
						<TableHead>
							<TableRow>
								<TableCell>Dessert (100g serving)</TableCell>
								<TableCell align='right'>Calories</TableCell>
								<TableCell align='right'>Fat (g)</TableCell>
								<TableCell align='right'>Carbs (g)</TableCell>
								<TableCell align='right'>Protein (g)</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{data.map((n) => [
								<TableRow key={n.id}>
									<TableCell>{n.name}</TableCell>
									<TableCell align='right'>{n.calories}</TableCell>
									<TableCell align='right'>{n.fat}</TableCell>
									<TableCell align='right'>{n.carbs}</TableCell>
									<TableCell align='right'>{n.protein}</TableCell>
								</TableRow>,
							])}
						</TableBody>
					</Table>
				</div>
			</Fragment>
		</>
	);
};

export default CrudForm;
