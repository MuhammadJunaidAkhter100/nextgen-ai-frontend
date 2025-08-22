import React from 'react';
import {
    Stack,
    Typography,
} from '@mui/material';
import {
    PhoneCallback,
    CalendarToday,
    AccessTime,
    CallOutlined,
    TimerOutlined,
} from '@mui/icons-material';

const ActivityItem = ({ extra, number }) => {

    return (
        <Stack
            direction={'row'}
            gap={2}
            sx={{
                color: 'primary.main',
                py: 2,
                px: 3,
            }}>
            <PhoneCallback sx={{ mt: 0.5 }} />
            <Stack color={'text.primary'} gap={1.5}>
                <Typography sx={{ fontSize: '20px', fontWeight: 400 }}>
                    {number}
                </Typography>
                <Stack direction={'row'} gap={2} flexWrap={'wrap'}>
                    <Typography variant='caption' sx={{
                        color: 'text.secondary',
                        display: 'flex',
                        gap: 0.5,
                        alignItems: 'center',
                    }}>
                        <CalendarToday sx={{ fontSize: 18 }} />
                        July 25, 2024
                    </Typography>
                    <Typography variant='caption' sx={{
                        color: 'text.secondary',
                        display: 'flex',
                        gap: 0.5,
                        alignItems: 'center',
                    }}>
                        <AccessTime sx={{ fontSize: 18 }} />
                        07 Days ago
                    </Typography>
                    <Typography variant='caption' sx={{
                        color: 'text.secondary',
                        display: 'flex',
                        gap: 0.5,
                        alignItems: 'center',
                    }}>
                        <CallOutlined sx={{ fontSize: 18 }} />
                        11 Seconds
                    </Typography>
                    <Typography variant='caption' sx={{
                        color: 'text.secondary',
                        display: 'flex',
                        gap: 0.5,
                        alignItems: 'center',
                    }}>
                        <TimerOutlined sx={{ fontSize: 18 }} />
                        6:42 PM
                    </Typography>
                </Stack>
                {extra ? (
                    <Typography variant='caption' sx={{
                        color: 'text.secondary',
                        mt: 1,
                    }}>
                        Some text for this spaceSome text for this spaceSome text for this spaceSome text for this spaceSome text for this spaceSome text for this space
                    </Typography>
                ) : null}
            </Stack>
        </Stack>
    )
}

export default ActivityItem