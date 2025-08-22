import React, { useState } from 'react';
import { Modal, Stack, Typography, TextField, Button, Box, Menu, MenuItem, Divider } from '@mui/material';
import ChatIcon from '../assets/chat-icon.png';
import SendIcon from '@mui/icons-material/Send';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const ChatAgentModal = ({ open, onClose }) => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'Jan Mayer',
            message: [
                "Hey Jake, I wanted to reach out because we saw your work contributions and were impressed by your work.",
            ],
            time: "12 mins ago"
        },
        {
            id: 3,
            sender: 'You',
            message: ["Hi Jan, sure I would love to. Thanks for taking the time to see my work!"],
            time: "12 mins ago"
        },
    ]);

    const [userMessage, setUserMessage] = useState('');
    const [anchorEl, setAnchorEl] = useState(null);

    const handleSendMessage = () => {
        if (userMessage.trim() === '') return;

        setMessages((prevMessages) => [
            ...prevMessages,
            { id: prevMessages.length + 1, sender: 'You', message: [userMessage], time: 'just now' },
        ]);
        setUserMessage('');
    };

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <Modal open={open} onClose={onClose} width={700} 
    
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
                <Stack direction="row" sx={{ marginBottom: 2 }}>
                    <img src={ChatIcon} style={{ width: '26px', height: '24px', marginRight: '4px' }} alt="Chat Icon" />
                    <Box>
                        <Typography variant='h6' sx={{ color: '#515B6F', fontSize: "16px" }}>Chat with your assistant</Typography>
                        <Typography variant='body2' sx={{ color: '#515B6F', fontSize: "14px" }}>
                            Chat with your assistant in real-time. Useful for testing faster instead of making a call each time.
                        </Typography>
                    </Box>
                </Stack>

                <Divider />

                <Divider sx={{ marginTop: 10 }}>
                    <Button
                        variant="outlined"
                        onClick={handleClick}
                        startIcon={<ExpandMoreIcon />}
                        sx={{
                            textTransform: 'none',
                            color: '#515B6F',
                            borderColor: '#D6DDEB',
                            padding: '6px 16px',
                        }}
                    >
                        Today
                    </Button>
                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleClose}
                        MenuListProps={{
                            'aria-labelledby': 'today-button',
                        }}
                    >
                        <MenuItem onClick={handleClose}>Today</MenuItem>
                        <MenuItem onClick={handleClose}>Yesterday</MenuItem>
                        <MenuItem onClick={handleClose}>Last 7 Days</MenuItem>
                    </Menu>
                </Divider>

                <Box sx={{ maxHeight: 300, overflowY: 'auto', marginBottom: 2, padding: 1 }}>
                    {messages.map((message) => (
                        <Box
                            key={message.id}
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: message.sender === 'You' ? 'flex-end' : 'flex-start',
                                // maxWidth: '492px',
                                marginBottom: '8px',
                            }}
                        >
                            <Typography variant="body2" sx={{
                                fontSize: "16px", fontWeight: "600" ,  alignItems: message.sender === 'You' ? 'flex-end' : 'flex-start',
                            }}>{message.sender}</Typography>

                            <Box
                                sx={{
                                    padding: '8px',
                                    bgcolor: message.sender === 'You' ? '#F8F8FD' : 'none',
                                    border: message.sender === 'Jan Mayer' ? '1px solid #D6DDEB' : 'none',
                                    color: "#515B6F",
                                    maxWidth: "400px"
                                }}
                            >
                                {message.message.map((text, index) => (
                                    <Typography key={index} variant="body2" sx={{ color: '#515B6F' }}>
                                        {text}
                                    </Typography>
                                ))}
                            </Box>
                            <Typography variant="caption" sx={{ color: '#7C8493', marginTop: '4px',fontSize:"16px" }}>
                                {message.time}
                            </Typography>
                        </Box>
                    ))}
                </Box>

                <Stack direction="row" spacing={1} sx={{ marginTop: 1, border: "1px solid #D6DDEB", padding: "4px" }}>
                    <TextField
                        fullWidth
                        variant="standard"
                        placeholder="Reply message"
                        value={userMessage}
                        onChange={(e) => setUserMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        InputProps={{
                            sx: {
                                border: 'none',
                                '&:before': { border: 'none' },
                                '&:after': { border: 'none' },
                            },
                        }}
                    />
                    <Button
                        variant="contained"
                        onClick={handleSendMessage}
                        sx={{ color: "#FFFFFF", backgroundColor: "#2196F3" }}
                    >
                        <SendIcon />
                    </Button>
                </Stack>

                <Button  variant="outlined" sx={{ marginTop: "15px" , borderColor:"#D0D5DD", color:"#344054"}} onClick={onClose}>
                    Cancel
                </Button>
            </Box>
        </Modal>
    );
};

export default ChatAgentModal;
