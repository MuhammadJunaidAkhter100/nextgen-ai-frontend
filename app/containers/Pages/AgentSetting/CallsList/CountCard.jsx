import React from 'react';
import PropTypes from 'prop-types';
import { Stack, Typography, Box, alpha } from '@mui/material';
import { Call, Contacts } from '@mui/icons-material';

const CountCard = ({ count, filled, title }) => {


    return (
        <Stack
            direction='row'
            alignItems='center'
            gap={1}
            justifyContent='space-between'
            sx={{
                border: 1,
                borderColor: '#2196F3',
                borderRadius: 2,
                minHeight: 112,
                padding: 3,
                bgcolor: "#F3FAFF",
            }}
        >
            <Stack gap={1}>
			<Typography
                    variant='h6'
                    color="#323232"
                    fontWeight={600}
					fontSize={19}
                >
                    {title}
                </Typography>
                <Typography
                    variant='h4'
                    sx={{
                        fontSize: 24,
                        fontWeight: 500,
                        color:'#323232',
                    }}
                >
                    {count}
                </Typography>
            </Stack>
        </Stack>
		
    );
};

CountCard.propTypes = {
    filled: PropTypes.bool,
    count: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
};

export default CountCard;

