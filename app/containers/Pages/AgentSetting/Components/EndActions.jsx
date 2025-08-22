import React, { useState,useEffect } from 'react';
import { Grid, Typography, Box, Divider, TextField, Select, MenuItem, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { Papper } from 'enl-components';
import deleteIcon2 from '../assets/deleteIcon2.png';
import CopyIcon from '../assets/CopyIcon.png';

const EndActions = ({ setEndActionPayloadData }) => {
    const [variableCards, setVariableCards] = useState([{
        id: 1,
        name: "",
        var_type: "",
        description: ""
    }]);
    const [endActionData, setEndActionData] = useState({
        webhook_status: "true",
        webhook_url: "",
        variables: [] 
    });

    const buttonStyles = (var_type) => ({
        maxWidth: 100,
        borderRadius: "8px",
        height: "32px",
        backgroundColor: endActionData.webHookType === var_type ? "#F3FAFF" : "transparent",
    });

    const handleAddVariable = () => {
        if (variableCards.length < 5) {
            const newId = variableCards.length + 1;
            const newVariable = { id: newId, name: "", var_type: "", description: "" };
            setVariableCards(prev => [...prev, newVariable]);
        }
        
    };
    useEffect(() => {
        setEndActionData((prevData) => ({
            ...prevData,
            variables: variableCards, 
        }));
    }, [variableCards]); 
    const handleDeleteVariable = (id) => {
        setVariableCards(variableCards.filter(card => card.id !== id));
    };

    const handleVariableChange = (id, field, value) => {
        setVariableCards(variableCards.map(card =>
            card.id === id ? { ...card, [field]: value } : card
        ));
    };

    const handleWebHookChange = (field, value) => {
        
        setEndActionData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = () => {
        
        setEndActionPayloadData(endActionData)
        console.log(endActionData,"endActionData")
    };
    const handleCopyVariable = (id) => {
        const cardToCopy = variableCards.find(card => card.id === id);
        if (cardToCopy && variableCards.length < 5) {
            const newId = variableCards.length + 1;
            const copiedCard = { ...cardToCopy, id: newId };
            setVariableCards(prev => [...prev, copiedCard]);
        }
    };
    return (
        <Box sx={{ width: '100%', marginTop: "48px" }}>
            <Typography variant="h6" fontWeight={600} color="#101828">
                Post Call Variables
            </Typography>

            {/* Render each variable card */}
            {variableCards.map(card => (
                <Papper sx={{ minHeight: 'unset !important', mt: 2 }} key={card.id}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typography variant="subtitle1" fontWeight={600}>Variable</Typography>
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <img onClick={() => handleCopyVariable(card.id)} src={CopyIcon} alt="Copy" style={{ width: "24px", cursor: 'pointer' }} />
                            <img onClick={() => handleDeleteVariable(card.id)} src={deleteIcon2} alt="Delete" style={{ width: "24px", cursor: 'pointer' }} />
                        </Box>
                    </Box>
                    <Divider sx={{ marginY: 2 }} />
                    <Grid container spacing={2} sx={{ marginTop: 2 }}>
                        <Grid item xs={3}>
                            <Typography variant="body1">Name<span style={{ color: 'red' }}>*</span></Typography>
                            <Select
                                fullWidth
                                value={card.name || ""}
                                onChange={(e) => handleVariableChange(card.id, 'name', e.target.value)}
                                sx={{ borderRadius: '8px' }}
                            >
                                <MenuItem value="Sale">Sale</MenuItem>
                                <MenuItem value="Marketing">Marketing</MenuItem>
                            </Select>
                        </Grid>
                        <Grid item xs={3}>
                            <Typography variant="body1">Type<span style={{ color: 'red' }}>*</span></Typography>
                            <Select
                                fullWidth
                                value={card.var_type || ""}
                                onChange={(e) => handleVariableChange(card.id, 'var_type', e.target.value)}
                                sx={{ borderRadius: '8px' }}
                            >
                                <MenuItem value="True">True</MenuItem>
                                <MenuItem value="False">False</MenuItem>
                                <MenuItem value="Number">Number</MenuItem>
                            </Select>
                        </Grid>
                        <Grid item xs={6}>
                            <Typography variant="body1">Description<span style={{ color: 'red' }}>*</span></Typography>
                            <TextField
                                fullWidth
                                sx={{ borderRadius: '8px' }}
                                value={card.description || ""}
                                onChange={(e) => handleVariableChange(card.id, 'description', e.target.value)}
                                placeholder="Sample description"
                            />
                        </Grid>
                    </Grid>
                </Papper>
            ))}

            <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 3 }}>
                <Button
                    size="large"
                    sx={{ backgroundColor: "#2196F3", color: "#FFFFFF", borderRadius: "8px" }}
                    onClick={handleAddVariable}
                    disabled={variableCards.length >= 5}
                    startIcon={<AddIcon />}
                    variant="contained"
                >
                    Add Variable
                </Button>
            </Box>

            {/* Webhook section */}
            <Papper sx={{ minHeight: 'unset !important', mt: 5 }}>
                <Typography variant="subtitle1" fontWeight={600}>Webhook</Typography>
                <Divider sx={{ marginY: 2 }} />
                <Grid container spacing={4}>
                    <Grid item xs={2}>
                        <Typography variant="body1">Work Status<span style={{ color: 'red' }}>*</span></Typography>
                        <Box sx={{ border: "1px solid #D0D5DD", borderRadius: '8px', p: 0.3, display: "flex", backgroundColor: "#F9FAFB" }}>
                            <Button
                                size="small"
                                onClick={() => handleWebHookChange('webhook_status', true)}
                                sx={buttonStyles('enabled')}
                                variant={endActionData.webhook_status === true ? 'outlined' : 'text'}
                                color="info"
                            >
                                Enabled
                            </Button>
                            <Button
                                size="small"
                                onClick={() => handleWebHookChange('webhook_status', false)}
                                sx={buttonStyles('disabled')}
                                variant={endActionData.webhook_status === false ? 'outlined' : 'text'}
                                color="error"
                            >
                                Disabled
                            </Button>
                        </Box>
                    </Grid>
                    <Grid item xs={6}>
                        <Typography variant="body1">Webhook URL<span style={{ color: 'red' }}>*</span></Typography>
                        <TextField
                            fullWidth
                            sx={{ borderRadius: '8px' }}
                            placeholder="autocalls.autocalls.ai"
                            value={endActionData.webhook_url}
                            onChange={(e) => handleWebHookChange('webhook_url', e.target.value)}
                        />
                    </Grid>
                </Grid>
                <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                    <Button variant="outlined" color="info" onClick={handleSubmit}>
                        Save
                    </Button>
                </Box>
            </Papper>
        </Box>
    );
};

export default EndActions;
