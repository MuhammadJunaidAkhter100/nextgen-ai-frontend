import React, { useState, useEffect } from 'react';
import {
    Box,
    Button,
    Typography,
    CircularProgress,
} from '@mui/material';
import axios from 'axios';

import TwilioDelModal from './Modal/TwilioDelModal';
import TwilioFormModal from './Modal/TwilioFormModal';

const Twilio = ({ authData, getEmailAuth, teamId }) => {
    const twilioAuthInfo = authData.filter((item) => item.type === 'TWILIO_SENDGRID')
    const [openModal, setOpenModal] = useState(false);
    const [openTwilioDelModal, setOpenTwilioDelModal] = useState(false);
    const [selectedID, setSelectedID] = useState('');

    return (
        <div>
            {twilioAuthInfo.length > 0 ? (
                twilioAuthInfo.map(item => (
                    <Box key={item.id} display="flex" alignItems="center" sx={{ marginTop: 2, marginBottom: 2 }}>
                        <Typography variant="body1" color="textPrimary" sx={{ marginLeft: 3 }}>
                            <i className="fa-solid fa-envelope" />&nbsp;{item.email_address}
                        </Typography>
                        <Button
                            variant="outlined"
                            color="error"
                            size="small"
                            onClick={() => {
                                setSelectedID(item.id);
                                setOpenTwilioDelModal(true);
                            }}
                            sx={{ marginLeft: 2 }}
                        >
                            Delete
                            <i className='fa fa-trash' />
                        </Button>
                    </Box>
                ))
            ) : (
                <Button
                    type='submit'
                    size='large'
                    variant='outlined'
                    sx={{ marginTop: '8px', marginLeft: '12px' }}
                    color='success'
                    onClick={() => setOpenModal(true)}
                >
                    <i className="fa-solid fa-envelope" />&nbsp;
                    Twilio
                </Button>
            )}
            {
                openModal && (
                    <TwilioFormModal
                        twilioAuthInfo={twilioAuthInfo}
                        openModal={openModal}
                        setOpenModal={setOpenModal}
                        getEmailAuth={getEmailAuth}
                    />
                )
            }
            {
                openTwilioDelModal && (
                    <TwilioDelModal
                        teamId={teamId}
                        openTwilioDelModal={openTwilioDelModal}
                        setOpenTwilioDelModal={setOpenTwilioDelModal}
                        selectedID={selectedID}
                        getEmailAuth={getEmailAuth}
                        twilioAuthInfo={twilioAuthInfo}
                    />
                )
            }
        </div>
    );
};

export default Twilio;
