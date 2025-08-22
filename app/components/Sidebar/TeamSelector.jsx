import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedTeamId, slicedSelectedTeamId } from '../../redux/slices/teamIdSlice';
import { Box, Typography } from '@mui/material';
import useStyles from './sidebar-jss';
import TeamList from './TeamList';
// icons
import GroupsIcon from '@mui/icons-material/Groups';
import AutorenewIcon from '@mui/icons-material/Autorenew';

const TeamSelector = () => {
	const { classes } = useStyles();
	const dispatch = useDispatch();
	const teamId = useSelector(slicedSelectedTeamId);
	const [team, setTeam] = useState('');
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [teamData, setTeamData] = useState([]);

	useEffect(() => {
		const selectedTeam = localStorage.getItem('selected_team');
		if (!team && !selectedTeam) {
			setIsModalOpen(true);
			return
		}
		const parseTeam = JSON.parse(selectedTeam);
		dispatch(setSelectedTeamId(parseTeam?.id));
		setTeam(parseTeam?.name);
	}, []);

	return (
		<div className={classes.teamSelector}>
			<Box sx={{ border: "1px solid #e1e6fe", borderRadius: "8px", padding: "4px 16px", height: "50px", width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
				<Box sx={{ display: "flex", justifyContent: "start", alignItems: "center" }}>
					<GroupsIcon
						fontSize='large'
						sx={{ color: 'text.secondary' }}
					/>
					<Typography sx={{ marginLeft: "12px" }}>{team ? team : "No Team Found"}</Typography>
				</Box>
				<Box sx={{ cursor: "pointer" }} >
					<AutorenewIcon
						onClick={() => setIsModalOpen(true)}
						fontSize='large'
						sx={{ color: 'text.secondary' }}
					/>
				</Box>
			</Box>


			{isModalOpen && <TeamList
				isModalOpen={isModalOpen}
				setIsModalOpen={setIsModalOpen}
				teamData={teamData}
				setTeam={setTeam}
				team={team}
			/>}
		</div>
	);
};

export default React.memo(TeamSelector);
