import React from 'react';
import { Stack, Card, CardContent, Typography } from '@mui/material';
import {
	CalendarToday,
	AccessTime,
	CallOutlined,
	TimerOutlined,
} from '@mui/icons-material';
import {
	justTheDateFormat,
	justTheTimeFormat,
	daysAgoFromCurrentDate,
} from '../../dateformatter';

import { timeDurationFormatter } from '../../durationFormat';

const Sidebar = ({ selectedCard, setSelectedCard, logData }) => {
	return (
		<Stack
			sx={{
				width: '100%',
				borderRight: 1,
				borderColor: 'divider',
				maxWidth: 348,
				minHeight: '600px',
				overflow: 'auto',
				height: 'calc(100vh - 184px)',
			}}
		>
			{logData.map((logItem, index) => (
				<React.Fragment key={index}>
					{(logItem.call_logs ?? [])
						.sort((a, b) => new Date(b.date_stamp) - new Date(a.date_stamp))
						.map((log, idx) => {
							const formattedDate = justTheDateFormat(log.date_stamp);
							const formattedDuration = timeDurationFormatter(log.duration);
							const daysFromCurrentDate = daysAgoFromCurrentDate(formattedDate);
							const formattedTime = justTheTimeFormat(log.date_stamp);
							return (
								<Card
									key={idx}
									sx={{
										borderRadius: 0,
										borderBottom: 1,
										borderColor: 'divider',
										'&:last-of-type': {
											borderBottom: 0,
										},
										cursor: 'pointer',
										height: 'fit-content',
										overflow: 'visible',
										boxShadow: 0,
										backgroundColor:
											selectedCard?.id === log?.id
												? 'primary.light'
												: 'transparent',
									}}
									onClick={() => setSelectedCard(log)}
								>
									<CardContent key={idx} sx={{ p: 3 }}>
										<Stack key={idx} gap={2}>
											<Typography
												sx={{
													fontSize: '20px',
													fontWeight: 400,
													color: selectedCard?.id === log?.id && 'primary.main',
												}}
											>
												{log.from_number}
											</Typography>
											<Stack
												key={idx}
												gap={1}
												flexWrap={'wrap'}
												sx={{
													color:
														selectedCard?.id === log?.id
															? 'primary.main'
															: 'text.secondary',
												}}
											>
												<Typography
													variant='caption'
													sx={{
														display: 'flex',
														gap: 0.5,
														alignItems: 'center',
													}}
												>
													<CalendarToday fontSize='inherit' />
													{formattedDate}
												</Typography>
												<Typography
													variant='caption'
													sx={{
														display: 'flex',
														gap: 0.5,
														alignItems: 'center',
													}}
												>
													<AccessTime fontSize='inherit' />
													{daysFromCurrentDate}
												</Typography>
												<Typography
													variant='caption'
													sx={{
														display: 'flex',
														gap: 0.5,
														alignItems: 'center',
													}}
												>
													<CallOutlined fontSize='inherit' />
													{formattedDuration}
												</Typography>
												<Typography
													variant='caption'
													sx={{
														display: 'flex',
														gap: 0.5,
														alignItems: 'center',
													}}
												>
													<TimerOutlined fontSize='inherit' />
													{formattedTime}
												</Typography>
											</Stack>
										</Stack>
									</CardContent>
								</Card>
							);
						})}
				</React.Fragment>
			))}
		</Stack>
	);
};

export default Sidebar;
