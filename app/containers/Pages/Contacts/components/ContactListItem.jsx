import React from 'react';
import { Stack, Typography } from '@mui/material';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';

const ContactListItem = ({ item, active, onClick }) => {
    return (
        <Stack gap={1} sx={{
            width: '100%',
            p: 2,
            borderBottom: 1,
            borderLeft: 3,
            borderBottomColor: 'divider',
            borderLeftColor: active ? 'primary.main' : 'transparent',
            cursor: 'pointer',
            transition: 'border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms'
        }}
            onClick={onClick}
        >

            <Typography
                variant='subtitle1'
                sx={{
                    fontSize: 20,
                    fontWeight: 500,
                    color: active && 'primary.main',
                    transition: 'color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms'
                }}
            >
                {item?.name}
            </Typography>
            <Typography variant='body2' sx={{
                color: 'text.secondary',
                display: 'flex',
                gap: 0.5,
                alignItems: 'center',
            }}>
                <CallOutlinedIcon sx={{ fontSize: 18 }} />
                {item?.number}
            </Typography>
        </Stack>
    )
}

export default ContactListItem
