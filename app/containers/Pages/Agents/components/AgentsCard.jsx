import React from 'react';
import { PropTypes } from 'prop-types';
import { Card, CardContent, CardActions, Button } from '@mui/material';
import { Avatar, Typography, IconButton, Stack } from '@mui/material';
import {
    SupportAgent,
    MoreHoriz
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const AgentsCard = ({ name, profile, id }) => {
    return (
        <Card
            elevation={0}
            sx={{
                border: 1,
                borderColor: 'divider',
                borderRadius: 2,
            }}
        >
            <CardContent
                sx={{
                    borderBottom: 1,
                    borderColor: 'divider',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    px: 3,
                    py: 4,
                    position: 'relative',
                }}
            >
                <Stack alignItems={'center'} justifyContent={'center'} gap={2}>
                    <Avatar
                        sx={{
                            width: 100,
                            height: 100,
                            backgroundColor: '#304FFE',
                            color: '#fff',
                            fontSize: 56,
                        }}
                    >
                        <SupportAgent fontSize='inherit' />
                    </Avatar>
                    <Typography variant='subtitle1' fontSize={20} fontWeight={600}>
                        {name}
                    </Typography>
                </Stack>
                <IconButton size='small' sx={{
                    color: 'text.primary',
                    position: 'absolute',
                    top: 8,
                    right: 12
                }}>
                    <MoreHoriz fontSize='small' />
                </IconButton>
            </CardContent>
            <CardActions sx={{ px: 2, py: 2, flexDirection: 'column', gap: 1 }}>
                <Stack direction={'row'} gap={1} width={'100%'}>
                    <Button variant="outlined" fullWidth size='large' sx={{ borderRadius: 1 }}>
                        <Typography sx={{ textDecoration: 'none', color: '#3F51B5', fontWeight: 600 }} component={Link} to={`/app/agents/${id}/workflows`}>
                            Cubes
                        </Typography>
                    </Button>
                    <Button variant="outlined" fullWidth size='large' sx={{ borderRadius: 1 }}>
                        <Typography sx={{ textDecoration: 'none', color: '#3F51B5', fontWeight: 600 }} component={Link} to={`/app/agents/${id}`}>
                            Master Settings
                        </Typography>
                    </Button>
                </Stack>
                <Button variant="outlined" fullWidth size='large' sx={{ borderRadius: 1 }} component={Link} to={`/app/agents/agentMasterSetting/${id}`}>
                    Master Setting V2
                </Button>
            </CardActions>
        </Card>
    )
}

AgentsCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired
};

export default AgentsCard
