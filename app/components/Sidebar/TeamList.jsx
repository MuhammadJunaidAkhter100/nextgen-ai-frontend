import React from 'react';
import { Box, Button, Card, Stack, Avatar, Typography, Modal } from '@mui/material';

import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import LinkIcon from '@mui/icons-material/Link';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

import Teams from './Comp/teams';
import AddTeam from './Comp/AddTeam';
import TeamForm from './Comp/TeamForm';
import { useState } from 'react';
// import Pricing from '../../../Subcription/Pricing';
import Pricing from '../../containers/Pages/Subcription/Pricing';

const TeamList = ({ isModalOpen, setIsModalOpen, teamData, setTeam, team }) => {
    const [index, setIndex] = useState(0);
    const [selectedInactiveTeam, setSelectedInactiveTeam] = useState(null);

    return (
        <div>
            <Modal open={isModalOpen}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Card sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    maxHeight: '85vh', // Limits height to 90% of the viewport
                    overflow: 'auto',
                    width: 1200,
                    bgcolor: 'background.paper',
                    boxShadow: 24,
                    p: 4,
                    borderRadius: 2,
                    padding: "15px"
                }}>
                    <Stack gap={2}>
                        <Stack
                            direction={'row'}
                            alignItems={'center'}
                            justifyContent={'space-between'}
                            gap={1}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Avatar
                                    sx={{
                                        backgroundColor: 'background.default',
                                        width: 44,
                                        height: 44,
                                        color: 'primary.main',
                                    }}
                                >
                                    <PeopleAltIcon fontSize='small' />
                                </Avatar>
                                &nbsp;&nbsp;
                                <Typography variant='h5' fontWeight={600} fontSize={20}>
                                    Your teams
                                </Typography>
                            </Box>

                            <Stack direction={'row'} gap={1}>
                                {index !== 0 ? (
                                    <Button
                                        onClick={() => setIndex(0)}
                                        variant='outlined'
                                        sx={{ borderRadius: '4px', minWidth: '175px' }}
                                        startIcon={<ArrowBackIosIcon />}
                                    >
                                        Back
                                    </Button>
                                ) : null}
                                <Button
                                    variant='outlined'
                                    sx={{ borderRadius: '4px', minWidth: '175px' }}
                                    startIcon={<PersonAddIcon />}
                                >
                                    INVITATIONS
                                </Button>
                                <Button
                                    variant='outlined'
                                    sx={{ borderRadius: '4px', minWidth: '175px' }}
                                    startIcon={<LinkIcon />}
                                >
                                    REFERRAL
                                </Button>
                                {team ? (
                                    <Button
                                        variant='outlined'
                                        color='error'
                                        sx={{ borderRadius: '4px', minWidth: '175px' }}
                                        startIcon={<ExitToAppIcon />}
                                        onClick={() => setIsModalOpen(false)}
                                    >
                                        EXIT
                                    </Button>
                                ) : null}
                            </Stack>
                        </Stack>

                        {(teamData?.team_exists === false || index === 1) ? (
                            <TeamForm onSuccess={() => setIndex(0)} />
                        ) : index === 2 ? (
                            <Pricing handleModalClose={() => setIsModalOpen(false)} selectedInactiveTeam={selectedInactiveTeam} setTeam={setTeam} />
                        ) : (
                            <>
                                <Teams setIsModalOpen={setIsModalOpen} setIndex={setIndex} setTeam={setTeam} setSelectedInactiveTeam={setSelectedInactiveTeam} />
                                <Button
                                    onClick={() => setIndex(1)}
                                    size='large'
                                    variant='outlined'
                                    sx={{
                                        backgroundColor: '#304FFE0D',
                                        '&:hover': {
                                            backgroundColor: '#304FFE33',
                                        },
                                    }}
                                >
                                    <AddTeam />
                                </Button>
                            </>
                        )
                        }
                    </Stack>
                </Card>
            </Modal>
        </div>
    )
}

export default TeamList