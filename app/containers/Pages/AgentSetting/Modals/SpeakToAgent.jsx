import React from 'react';
import { Modal, Stack, Typography, TextField, Button, Box, Divider, Paper } from '@mui/material';
import phoneOutgoing from '../assets/phone-outgoing.png';
import phoneIncoming from '../assets/phone-incoming.png';
import Callicon from '../assets/Callicon.png';

const SpeakToAgent = ({ open, onClose }) => {
    return (
        <Modal open={open} onClose={onClose}
        >
            <Box

                sx={{
                    width:700,
                    padding: 2,
                    borderRadius: 2,
                    bgcolor: 'background.paper',
                    border: '1px solid #D6DDEB',
                    mx: 'auto', my: 4, bgcolor: 'background.paper'
                }}
            >
                <Typography variant='h6' sx={{ color: '#101828', fontSize: "18px", mb: 2 }}>Add bot instruction</Typography>
                
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Paper sx={{ p:2, width: "318px", border: "1px solid #EAECF0" }}>
                        <Stack direction="row" sx={{ marginBottom: 2 }}>
                            <img src={phoneOutgoing} alt="Phone forward" style={{ width: "17px", height: "17px", marginRight: "8px" }} />
                            <Box>
                                <Typography variant='h6' sx={{ color: '#2196F3', fontSize: "14px" }}>For outbound assistant</Typography>
                                <Typography variant='body2' sx={{ color: '#667085', fontSize: "12px", lineHeight: "18px", mb: 1 }}>
                                    Get a phone call from your assistant.
                                </Typography>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="body1" fontWeight={400} gutterBottom>
                                    Your phone number<span style={{ color: 'red' }}>*</span>
                                </Typography>
                                <TextField
                                    fullWidth
                                    sx={{
                                        '& .MuiOutlinedInput-root': { borderRadius: '8px' },
                                    }}
                                />
                            </Box>
                        </Stack>
                    </Paper>
                    
                    {/* Inbound Assistant */}
                    <Paper sx={{ p:2, width: "318px", border: "1px solid #EAECF0" }}>
                        <Stack direction="row" sx={{ marginBottom: 2 }}>
                            <img src={phoneIncoming} alt="Phone forward" style={{ width: "17px", height: "17px", marginRight: "8px" }} />
                            <Box sx={{  width: '100%' }}>
                                <Typography variant='h6' sx={{ color: '#2196F3', fontSize: "14px" }}>For inbound assistant</Typography>
                                <Typography variant='body2' sx={{ color: '#667085', fontSize: "12px", lineHeight: "18px", mb: 1 }}>
                                    Call your assistant now using the phone number you have configured in your assistant.
                                </Typography>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant='h6' sx={{ color: '#344054', fontSize: "16px", fontWeight: 600 , textAlign:"center"}}>
                                    +1 909-323-0979
                                </Typography>
                            </Box>
                        </Stack>
                    </Paper>
                </Box>
                
                {/* Buttons */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-start', gap: 2, mt: 3 }}>
                    <Button
                        variant="contained"
                        size="large"
                        sx={{ backgroundColor: "#2196F3", color: "#FFFFFF" , width:"180px" }}
                    >
                        <img src={Callicon} alt="Phone icon" style={{ width: "16px", height: "16px", marginRight: "8px" }} />
                        Call me now
                    </Button>
                    <Button
                        size="large"
                        variant="outlined"
                        sx={{ borderColor: "#D0D5DD", color: "#344054" , width:"180px" }}
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
}

export default SpeakToAgent;
