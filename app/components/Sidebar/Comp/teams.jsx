import React, { useState, useEffect } from 'react';
import client from '../../../utils/axios';
import { useDispatch } from 'react-redux';
import { setSelectedTeamId } from '../../../redux/slices/teamIdSlice';
import { Box, Button, Avatar, Typography, CircularProgress, Stack } from '@mui/material';
import CachedIcon from '@mui/icons-material/Cached';
import Person3Icon from '@mui/icons-material/Person3';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';

const Teams = ({ setIsModalOpen, setIndex, setTeam, setSelectedInactiveTeam }) => {
    const dispatch = useDispatch();
    const [userTeams, setUserTeams] = useState([]);
    const [loading, setLoading] = useState(false);
    const [refetchTrigger, setRefetchTrigger] = useState(0);
    const [teamsError, setTeamsError] = useState(false);
    const userId = localStorage.getItem('userID');

    const fetchUserTeams = async () => {
        setLoading(true);
        setTeamsError(false);
        try {
            const response = await client.get(`/api/team/user/${userId}`);
            setUserTeams(response?.data);
        } catch (error) {
            console.error('Error fetching teams:', error);
            setTeamsError(true);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUserTeams();
    }, [refetchTrigger, userId]);

    const onTeamClick = (team) => {
        if (team?.has_paid_plan) {
            localStorage.setItem('selected_team', JSON.stringify(team));
            setTeam(team?.name);
            dispatch(setSelectedTeamId(team?.id));
            setIsModalOpen(false);
        } else {
            setSelectedInactiveTeam(team);
            setIndex(2);
        }
    };

    if (loading) {
        return (
            <Stack justifyContent={'center'} alignItems={'center'} minHeight={120}>
                <CircularProgress />
            </Stack>
        )
    }

    return (
        <>
            {userTeams?.length ? userTeams?.map((team, idx) => (
                <Button
                    onClick={() => onTeamClick(team)}
                    size='large'
                    variant='outlined'
                    key={idx}
                    sx={{
                        textAlign: 'left',
                        display: 'flex',
                        justifyContent: 'left',
                        alignItems: 'left',
                        backgroundColor: 'white',
                        '&:hover': {
                            backgroundColor: '#304FFE0D',
                        },
                    }}
                >
                    <Box>
                        <Typography fontWeight={600} fontSize={32} color={'#304FFE'}>
                            {team?.name}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                {
                                    team?.has_paid_plan === true ? (
                                        <Avatar
                                            sx={{
                                                marginBottom: '1px',
                                                backgroundColor: '#38D21F',
                                                width: 8,
                                                height: 8,
                                                color: '#38D21F',
                                            }}
                                        ></Avatar>
                                    ) : (
                                        <Avatar
                                            sx={{
                                                marginBottom: '1px',
                                                backgroundColor: 'red',
                                                width: 8,
                                                height: 8,
                                                color: 'red',
                                            }}
                                        ></Avatar>
                                    )
                                }
                                &nbsp;&nbsp;
                                <Typography
                                    fontWeight={400}
                                    fontSize={14}
                                    color={'#3F4A5D'}
                                >
                                    {team?.has_paid_plan === true ? "Active" : "Inactive"}
                                </Typography>
                            </Box>
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    marginLeft: '10px',
                                }}
                            >
                                <LocalPhoneIcon
                                    sx={{
                                        marginBottom: '1px',
                                        backgroundColor: '#fff',
                                        width: 15,
                                        height: 17,
                                        color: '#0000008A',
                                    }}
                                />
                                &nbsp;
                                <Typography
                                    fontWeight={400}
                                    fontSize={14}
                                    color={'#3F4A5D'}
                                >
                                    {team?.phone}
                                </Typography>
                            </Box>
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    marginLeft: '10px',
                                }}
                            >
                                <Person3Icon
                                    sx={{
                                        marginBottom: '1px',
                                        backgroundColor: '#fff',
                                        width: 15,
                                        height: 17,
                                        color: '#0000008A',
                                    }}
                                />
                                &nbsp;
                                <Typography
                                    fontWeight={400}
                                    fontSize={14}
                                    color={'#3F4A5D'}
                                >
                                    {team?.number_of_users} Member(s)
                                </Typography>
                            </Box>
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    marginLeft: '10px',
                                }}
                            >
                                <SupportAgentIcon
                                    sx={{
                                        marginBottom: '1px',
                                        backgroundColor: '#fff',
                                        width: 15,
                                        height: 17,
                                        color: '#0000008A',
                                    }}
                                />
                                &nbsp;
                                <Typography
                                    fontWeight={400}
                                    fontSize={14}
                                    color={'#3F4A5D'}
                                >
                                    {team?.number_of_agents} Agent(s)
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                </Button>
            )) : (
                <Stack justifyContent={'center'} alignItems={'center'} minHeight={120} gap={2}>
                    <Typography variant='subtitle2'>
                        No data founds
                    </Typography>
                    {teamsError ? (
                        <Button
                            variant='outlined'
                            startIcon={<CachedIcon />}
                            onClick={() => setRefetchTrigger(prev => prev + 1)}
                        >
                            Refresh
                        </Button>
                    ) : null}
                </Stack>
            )}
        </>
    );
};

export default Teams;