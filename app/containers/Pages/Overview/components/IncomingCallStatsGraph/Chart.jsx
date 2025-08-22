/* eslint-disable object-curly-newline */
/* eslint-disable arrow-body-style */
/* eslint-disable indent */
/* eslint-disable no-tabs */

import React from 'react';
import { Box } from '@mui/material';
import {
	PieChart,
	Pie,
	Cell,
	ResponsiveContainer,
	Legend,
	Line,
} from 'recharts';

const Chart = () => {
	const data = [
		{ name: 'Handled', value: 400 },
		{ name: 'Transfered', value: 300 },
	];

	const COLORS = ['#304FFE', '#F97316'];

	const RADIAN = Math.PI / 180;
	const renderCustomizedLabel = ({
		cx,
		cy,
		midAngle,
		innerRadius,
		outerRadius,
		percent,
		index,
	}) => {
		const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
		const x = cx + radius * Math.cos(-midAngle * RADIAN);
		const y = cy + radius * Math.sin(-midAngle * RADIAN);

		return (
			<text
				x={x}
				y={y}
				fill='white'
				textAnchor={x > cx ? 'start' : 'end'}
				dominantBaseline='central'
			>
				{`${(percent * 100).toFixed(0)}%`}
			</text>
		);
	};

	return (
		<div>
			<Box sx={{ width: '100%', height: 250 }}>
				<ResponsiveContainer width='100%' height='100%'>
					<PieChart>
						<Pie
							data={data}
							cx='50%'
							cy='50%'
							labelLine={false}
							label={renderCustomizedLabel}
							outerRadius={100}
							fill='#8884d8'
							dataKey='value'
						>
							{data.map((entry, index) => (
								<Cell
									key={`cell-${index}`}
									fill={COLORS[index % COLORS.length]}
								/>
							))}
						</Pie>
						<Legend
							align='right'
							verticalAlign='top'
							wrapperStyle={{
								position: 'absolute',
								top: -72,
								right: 0,
								fontSize: '14px',
							}}
						/>
						<Line />
						<Line />
					</PieChart>
				</ResponsiveContainer>
			</Box>
		</div>
	);
};

export default Chart;
