import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Modal, Stack, Typography, TextField, Select, MenuItem, Box, Button } from '@mui/material';
import { AgentV2Apis } from '../../../../api/endpoints/agent-v2';
import ErrorInfoIcon from '../assets/ErrorInfoIcon.png';
import TextareaAutosize from '@mui/material/TextareaAutosize';

const EditInstruction = ({ data, onClose, agentId ,fetchData}) => {
    const [instructionData, setInstructionData] = useState({
        name: data?.name || '',
        type: data?.type || 'Note',
        content: data?.content || '',
    });



    const handleSubmit = async () => {
        const payload = {
            agent_id: agentId,
            ...instructionData
        };

        try {
            await AgentV2Apis.editInstruction(payload, data.id);
            fetchData()
            onClose();
        } catch (error) {
            console.error('Error adding instruction:', error);
        }
    };

    useEffect(() => {
        setInstructionData({
            name: data?.name || '',
            type: data?.type || 'Note',
            content: data?.content || '',
        });
    }, [data]);
    return (
        <Modal open={data} onClose={onClose}>
            <Box sx={{ p: 3, width: 550, mx: 'auto', my: 4, bgcolor: 'background.paper', borderRadius: 2 }}>
                <Typography variant="h6" sx={{ color: '#101828', fontSize: "18px", mb: 2 }}>
                    Edit bot instruction
                </Typography>

                <Stack direction="row" gap={2} alignItems="center" sx={{ mt: 2 }}>
                    <img src={ErrorInfoIcon} alt="Info icon" style={{ width: "48px", height: "48px" }} />
                    <Box>
                        <Typography sx={{ color: '#DC6803', lineHeight: "20px", fontSize: "12px" }}>
                            Attention needed
                        </Typography>
                        <Typography sx={{ color: '#667085', lineHeight: "20px", fontSize: "12px", fontWeight: "400" }}>
                            Use this form to edit a instruction to your bot. These will be directly inserted into the prompt, like "Job", "Role", "Do Not", etc.
                        </Typography>
                    </Box>
                </Stack>

                <Typography variant="body1" fontWeight={500} sx={{ mt: 2 }}>
                    Instructions Name
                </Typography>
                <TextField
                    fullWidth
                    sx={{ mt: 1, borderRadius: "8px" }}
                    value={instructionData.name}
                    onChange={(e) => setInstructionData({ ...instructionData, name: e.target.value })}
                />

                <Typography variant="body1" fontWeight={500} sx={{ mt: 2 }}>
                    Type<span style={{ color: 'red' }}>*</span>
                </Typography>
                <Select
                    inputProps={{ 'aria-label': 'Without label' }}
                    fullWidth
                    value={instructionData.type}
                    onChange={(e) => setInstructionData({ ...instructionData, type: e.target.value })}
                    sx={{ borderRadius: '8px', mt: 1 }}
                >
                    <MenuItem value="assignedDuties">Assigned Duties</MenuItem>
                    <MenuItem value="guidelines">Guidelines</MenuItem>
                    <MenuItem value="forbiddenActions">Forbidden Actions</MenuItem>
                    <MenuItem value="basicKnowledge">Basic Knowledge</MenuItem>
                    <MenuItem value="escalationProtocols">Escalation Protocol</MenuItem>
                </Select>

                <Typography variant="body1" fontWeight={500} sx={{ mt: 2 }}>
                    Content
                </Typography>
                <TextareaAutosize
                    minRows={4}
                    placeholder="Hi! I'm John, a virtual receptionist. How can I help you today?"
                    style={{
                        width: '100%',
                        marginTop: '8px',
                        padding: '8px',
                        borderRadius: '8px',
                        borderColor: '#D0D5DD',
                        fontFamily: 'inherit',
                        fontSize: '16px'
                    }}
                    value={instructionData.content}
                    onChange={(e) => setInstructionData({ ...instructionData, content: e.target.value })}
                />
                <Typography variant="caption" sx={{ color: "#667085", fontSize: "14px", mt: 1 }}>
                    275 characters left
                </Typography>

                <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
                    <Button
                        variant="outlined"
                        sx={{ flex: 1, borderColor: "#D0D5DD", color: "#344054" }}
                        onClick={onClose}
                        size="large"
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        size="large"
                        sx={{ flex: 1, backgroundColor: "#2196F3", color: "#FFFFFF" }}
                        onClick={handleSubmit}
                    >
                        Edit
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
};

EditInstruction.propTypes = {
    data: PropTypes.any.isRequired,
    onClose: PropTypes.func.isRequired,
    agentId: PropTypes.number.isRequired
};

export default EditInstruction;
