import React from 'react';
import { Papper } from 'enl-components';
import {
    Stack,
    Typography,
    Avatar,
    Box,
    Button,
} from '@mui/material';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import VoicemailOutlinedIcon from '@mui/icons-material/VoicemailOutlined';

const CallRecordings = () => {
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
                        <VoicemailOutlinedIcon fontSize='small' />
                    </Avatar>
                    <Box>
                        <Typography variant='h5' fontWeight={600} fontSize={18}>
                            Call Recordings
                        </Typography>
                        <Typography variant='body2' color={'textSecondary'}>
                            Recordings of the calls between client and asssitant
                        </Typography>
                    </Box>
                </Stack>

                <Button variant="outlined" startIcon={<FileDownloadOutlinedIcon fontSize='small' />}>
                    Download
                </Button>
            </Stack>
            <Box sx={{ p: 3 }}>
                <audio controls style={{ width: '100%' }}>
                    <source src="horse.ogg" type="audio/ogg" />
                    <source src="horse.mp3" type="audio/mpeg" />
                    Your browser does not support the audio element.
                </audio>
            </Box>
        </Papper>
    )
}

export default CallRecordings
