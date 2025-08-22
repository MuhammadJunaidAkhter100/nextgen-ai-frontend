import React from 'react';
import { Papper } from 'enl-components';
import {
    Stack,
    Typography,
    Avatar,
    Box,
    Divider,
    Chip,
} from '@mui/material';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import KeyboardArrowDownOutlinedIcon from '@mui/icons-material/KeyboardArrowDownOutlined';
const Transcript = () => {

    const messages = [
        {
            agent: false,
            name: 'Jan Mayer',
            messages: ['Hey Jake, I wanted to reach out because we saw your work contributions and were impressed by your work. ', 'We want to invite you for a quick interview'],
            time: '12 mins ago',
        },
        {
            agent: true,
            name: 'You',
            messages: ['Hi Jan, sure I would love to. Thanks for taking the time to see my work!'],
            time: '12 mins ago',
        }
    ];

    return (
        <Papper disablePadding sx={{ minHeight: '100% !important', width: '100%', }}>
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
                        <QuestionAnswerIcon fontSize='small' />
                    </Avatar>
                    <Box>
                        <Typography variant='h5' fontWeight={600} fontSize={18}>
                            Transcript
                        </Typography>
                        <Typography variant='body2' color={'textSecondary'}>
                            Dialog transcript between the client ad the assistant
                        </Typography>
                    </Box>
                </Stack>
            </Stack>
            <Box sx={{ py: 3, px: 4, minHeight: 300 }}>
                <Stack gap={3}>
                    <Divider>
                        <Chip
                            icon={<KeyboardArrowDownOutlinedIcon />}
                            variant="outlined"
                            label="Today"
                        />
                    </Divider>
                    {messages.map((msg, i) => (
                        <Stack
                            key={i}
                            alignItems={msg?.agent ? 'flex-end' : 'flex-start'}
                            gap={1}
                            sx={{
                                maxWidth: '70%',
                                ml: msg?.agent && 'auto'
                            }}
                        >
                            <Typography
                                variant='subtitle1'
                                fontWeight={600}
                            >
                                {msg?.name}
                            </Typography>
                            {msg?.messages.map((item, i) => (
                                <Box
                                    key={i}
                                    sx={{
                                        border: 1,
                                        borderColor: 'divider',
                                        p: 2,
                                        maxWidth: '100%'
                                    }}
                                >
                                    <Typography
                                        variant='body1'
                                        color={'textSecondary'}
                                    >
                                        {item}
                                    </Typography>
                                </Box>
                            ))}
                            <Typography
                                variant='body1'
                                color={'textSecondary'}
                            >
                                {msg?.time}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </Box>
        </Papper>
    )
}

export default Transcript
