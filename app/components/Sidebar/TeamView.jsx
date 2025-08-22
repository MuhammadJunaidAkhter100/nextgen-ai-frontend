import React, { useMemo } from 'react';

import { Stack, Typography } from '@mui/material';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import PersonIcon from '@mui/icons-material/Person';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

const TeamView = React.memo(({ teamName, numberOfUsers, numberOfAgents }) => {
	const info = useMemo(
		() => [
			{
				icon: <PersonIcon fontSize='inherit' sx={{ fontSize: 12 }} />,
				label: `${numberOfUsers} Members`,
			},
			{
				icon: <SupportAgentIcon fontSize='inherit' sx={{ fontSize: 12 }} />,
				label: `${numberOfAgents} Agents`,
			},
		],
		[numberOfUsers, numberOfAgents]
	);

	return (
		<Stack gap={0.5} py={0.5} className='teamview' width={'100%'}>
			<Typography
				variant='subtitle1'
				fontWeight={600}
				color={'primary.main'}
				className='title'
				sx={{
					display: 'flex',
					alignItems: 'center',
					gap: 0.5,
				}}
			>
				<FiberManualRecordIcon
					fontSize='inherit'
					sx={{ fontSize: 12, color: teamName?.active ? '#38D21F' : '#D21F1F' }}
				/>
				{teamName}
			</Typography>
			<Stack
				direction={'row'}
				alignItems={'center'}
				className='hideable'
				maxWidth={200}
				gap={1}
			>
				{info?.map((item, i) => (
					<Typography
						key={i}
						variant='caption'
						color={'text.secondary'}
						sx={{
							display: 'flex',
							alignItems: 'center',
							gap: 0.5,
							whiteSpace: 'nowrap',
						}}
					>
						{item?.icon}
						{item?.label}
					</Typography>
				))}
			</Stack>
		</Stack>
	);
});

export default TeamView;
