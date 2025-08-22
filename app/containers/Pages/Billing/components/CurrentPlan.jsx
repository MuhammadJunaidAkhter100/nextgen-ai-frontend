/* eslint-disable */
import React, { useEffect, useState } from 'react';
import { Papper } from 'enl-components';
import { teamBillingApis } from '../../../../api/endpoints/team-billing-apis';
import {
    Stack,
    Typography,
    Avatar,
    Box,
    CircularProgress,
    Skeleton,
} from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';
// integration
import { useSelector } from 'react-redux';
import { slicedSelectedTeamId } from '../../../../redux/slices/teamIdSlice';

const CurrentPlan = ({ details, setDetails }) => {
    const teamId = useSelector(slicedSelectedTeamId);
    const [loading, setLoading] = useState(false);

    const fetchCurrentPlan = async () => {
        setLoading(true);
        try {
            const response = await teamBillingApis.getCurrentPlan(teamId);
            setDetails(response?.data);
        } catch (err) {
            console.error('Team Credit:', { err });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCurrentPlan();
    }, [teamId]);

    return (
        <Papper disablePadding sx={{ minHeight: 'unset !important', width: '100%' }}>
            <Stack
                direction={'row'}
                alignItems={'center'}
                gap={3}
                justifyContent={'space-between'}
                sx={{
                    p: 2,
                    borderBottom: 1,
                    borderColor: 'divider',
                }}
            >
                <Stack
                    direction={'row'}
                    alignItems={'center'}
                    gap={1}
                >
                    <Avatar sx={{
                        backgroundColor: 'background.default',
                        width: 44,
                        height: 44,
                        color: 'primary.main'
                    }}>
                        {loading ? (
                            <CircularProgress size={24} />
                        ) : (
                            <InboxIcon fontSize='small' />
                        )}
                    </Avatar>
                    <Typography variant='h5' fontWeight={600} fontSize={20}>
                        Current Plan
                    </Typography>
                </Stack>
            </Stack>
            <Box sx={{ p: 3 }}>
                {loading ? (<>
                    <Skeleton variant="text" sx={{ fontSize: '20px', maxWidth: 200 }} />
                    <Skeleton variant="text" sx={{ fontSize: '14px', maxWidth: 150 }} />
                </>) : (<>
                    <Typography variant='h6' fontWeight={700}>{details?.plan}</Typography>
                    <Typography
                        variant='body2'
                        color={'text.secondary'}
                        sx={{ textTransform: 'capitalize' }}
                    >
                        <b>Availability:</b> {details?.billing_period?.toLowerCase()?.replaceAll('_', ' ')}
                    </Typography>
                </>)}
            </Box>
        </Papper>
    )
}

export default CurrentPlan
