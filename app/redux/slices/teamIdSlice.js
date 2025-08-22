import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	teamId: null,
	selectedTeamId: null,
};

export const teamIdSlice = createSlice({
	name: 'team ID slices',
	initialState,
	reducers: {
		setTeamId: (state, action) => {
			state.teamId = action.payload;
		},
		setSelectedTeamId: (state, action) => {
			state.selectedTeamId = action.payload;
		},
	},
});

export const { setTeamId, setSelectedTeamId } = teamIdSlice.actions;
export default teamIdSlice.reducer;

export const slicedTeamId = (state) => state.teamIdSlice.teamId;
export const slicedSelectedTeamId = (state) => state.teamIdSlice.selectedTeamId;
