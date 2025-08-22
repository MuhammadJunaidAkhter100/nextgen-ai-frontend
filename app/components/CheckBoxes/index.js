import React from 'react';
import { Avatar } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

// CheckIcon component
export const SuccessCheckAvatar = ({ onClick }) => {
    return (
        <Avatar
            onClick={onClick}
            sx={{
                width: 28,
                height: 28,
                backgroundColor: '#4CAF50',
                cursor: 'pointer',
                '&:hover': {
                    bgcolor: '#45A049',
                },
            }}
        >
            <CheckIcon sx={{ color: '#ffffff', fontSize: '20px' }} />
        </Avatar>
    );
};
export const PrimaryCheckAvatar = ({ onClick }) => {
    return (
        <Avatar
            sx={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: 24,
                height: 24,
                backgroundColor: '#40C4FF'
            }}
        >
            <CheckIcon sx={{ color: '#ffffff', fontSize: '18px' }} />
        </Avatar>
    );
};

// CloseIcon component
export const ErrorCloseAvatar = ({ onClick }) => {
    return (
        <Avatar
            onClick={onClick}
            sx={{
                width: 28,
                height: 28,
                backgroundColor: 'red',
                cursor: 'pointer',
            }}
        >
            <CloseIcon sx={{ color: '#ffffff', fontSize: '20px' }} />
        </Avatar>
    );
};
