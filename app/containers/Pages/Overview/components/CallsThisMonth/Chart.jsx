import React, { useState, useEffect, useMemo } from 'react';
import {
	BarChart,
	Bar,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	Legend,
	Label,
	ResponsiveContainer,
} from 'recharts';
import {
	getDaysOfCurrentMonth,
	getCurrentMonth,
} from '../../../../../utils/getCurrentMonthAndDays';

const Chart = ({ selectedTeamId }) => {
	const [callsThisMonthData, setcallsThisMonthData] = useState([]);

	useEffect(() => {
		const fetchCallsThisMonthData = async () => {
			if (!selectedTeamId) return;

			try {
				// Get the token from localStorage or another source
				const token = localStorage.getItem('authToken'); // replace with your method to get the token
				const response = await fetch(
					`${process.env.REACT_APP_FLASK_APP_URL}/api/calls_this_month/team/${selectedTeamId}`,
					{
						headers: {
							Authorization: `Bearer ${token}`, // Add the token to the Authorization header
						}
					}
				);

				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}

				const data = await response.json();

				const callsThisMonth = data[0] ? data[0].calls_this_month : 0;
				setcallsThisMonthData(callsThisMonth);
			} catch (error) {
				console.error('Error fetching calls this month data:', error);
			}
		};

		if (selectedTeamId) {
			fetchCallsThisMonthData();
		}
	}, [selectedTeamId]);

	const chartData = useMemo(
		() => getDaysOfCurrentMonth(callsThisMonthData),
		[callsThisMonthData]
	);

	return (
		<ResponsiveContainer width='100%' height='100%'>
			<BarChart
				width={500}
				height={300}
				data={chartData}
				margin={{
					right: 30,
					bottom: 24,
				}}
			>
				<Legend
					align='right'
					verticalAlign='top'
					height={36}
					iconType='rect'
					wrapperStyle={{
						position: 'absolute',
						top: -56,
						right: 19,
						fontSize: '14px',
					}}
				/>
				<CartesianGrid strokeDasharray='3 3' />
				<XAxis dataKey='day' fill='#747EA9' color='#747EA9'>
					<Label
						value={getCurrentMonth()}
						offset={0}
						position='bottom'
						valueStyle={{ color: '#304FFE', fontWeight: 'bold' }}
					/>
				</XAxis>
				<YAxis
					type='number'
					domain={[0, 50]}
					ticks={Array.from({ length: 21 }, (_, i) => i * 2)}
				/>
				<Tooltip />
				<Bar dataKey='calls' fill='#304FFE' />
			</BarChart>
		</ResponsiveContainer>
	);
};

export default Chart;
