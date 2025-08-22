import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Grid, Typography, Button, Box, TextField, Select, MenuItem } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import USFlag from '../assets/USFlag.png';
import ChatAgentModal from '../Modals/ChatAgentModal';
import SpeakToAgent from '../Modals/SpeakToAgent';
import { Papper } from 'enl-components';

const AgentSettingCreation = ({ setAgentSettingPayload, agentData }) => {
    const [agentSettingData, setAgentSettingData] = useState({
        language: '',
        name: '',
        timezone: '',
    });
    const [modalOpen, setModalOpen] = useState(false);
    const [speakToAgentOpen, setSpeakToAgentOpen] = useState(false);

    useEffect(() => {
        if (agentData) {
            setAgentSettingData({
                language: agentData.language || '',
                name: agentData.name || '',
                timezone: agentData.timezone || '',
            });
        }
    }, [agentData]);

    const handleInputChange = (key, value) => {
        setAgentSettingData(prevState => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleSubmit = () => {
        console.log(agentSettingData,"agentSettingData")
        setAgentSettingPayload(agentSettingData);
    };

    return (

        <div>
            <Helmet>
                <title>Agent Settings</title>
                <meta name="description" content="Manage Agent Settings" />
            </Helmet>

            <Box sx={{ width: '100%' }}>
                <Box sx={{ mt: 2 }}>
                    <Typography variant="h6" fontWeight={600} color="#101828">
                        Agent Settings
                    </Typography>
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} style={{ marginTop: "15px" }}>
                        <Grid item xs={12} md={5}>
                            <Typography variant="subtitle2" fontWeight={600} color="#344054">
                                Agent Settings
                            </Typography>
                            <Typography variant="body2" color="#667085">
                                Update/Edit the agent details.
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={7}>
                            <Papper sx={{ minHeight: 'unset !important' }}>
                                <Typography variant="body1" fontWeight={400} gutterBottom>
                                    Name<span style={{ color: 'red' }}>*</span>
                                </Typography>
                                <TextField
                                    fullWidth
                                    value={agentSettingData.name}
                                    onChange={(e) => handleInputChange('name', e.target.value)}
                                    sx={{
                                        '& .MuiOutlinedInput-root': { borderRadius: '8px' },
                                    }}
                                />

                                <Typography variant="body1" fontWeight={400} sx={{ mt: 2 }}>
                                    Languages<span style={{ color: 'red' }}>*</span>
                                </Typography>
                                <Select
                                    inputProps={{ 'aria-label': 'Without label' }}
                                    fullWidth
                                    value={agentSettingData.language}
                                    onChange={(e) => handleInputChange('language', e.target.value)}
                                    sx={{ borderRadius: '8px' }}
                                >
                                    <MenuItem value={'bulgarian'}>Bulgarian</MenuItem>
                                    <MenuItem value={'catalan'}>Catalan</MenuItem>
                                    <MenuItem value={'chinese (simplified)'}>Chinese (Simplified)</MenuItem>
                                    <MenuItem value={'chinese (traditional)'}>Chinese (Traditional)</MenuItem>
                                    <MenuItem value={'cantonese'}>Cantonese</MenuItem>
                                    <MenuItem value={'czech'}>Czech</MenuItem>
                                    <MenuItem value={'danish'}>Danish</MenuItem>
                                    <MenuItem value={'dutch'}>Dutch</MenuItem>
                                    <MenuItem value={'english generic'}>English Generic</MenuItem>
                                    <MenuItem value={'english (us)'}>English (US)</MenuItem>
                                    <MenuItem value={'english (uk)'}>English (UK)</MenuItem>
                                    <MenuItem value={'english (australia)'}>English (Australia)</MenuItem>
                                    <MenuItem value={'english (india)'}>English (India)</MenuItem>
                                    <MenuItem value={'english (new zealand)'}>English (New Zealand)</MenuItem>
                                    <MenuItem value={'english (south africa)'}>English (South Africa)</MenuItem>
                                    <MenuItem value={'english (ireland)'}>English (Ireland)</MenuItem>
                                    <MenuItem value={'estonian'}>Estonian</MenuItem>
                                    <MenuItem value={'finnish'}>Finnish</MenuItem>
                                    <MenuItem value={'flemish'}>Flemish</MenuItem>
                                    <MenuItem value={'french'}>French</MenuItem>
                                    <MenuItem value={'french (canada)'}>French (Canada)</MenuItem>
                                    <MenuItem value={'german'}>German</MenuItem>
                                    <MenuItem value={'swiss german'}>Swiss German</MenuItem>
                                    <MenuItem value={'greek'}>Greek</MenuItem>
                                    <MenuItem value={'hindi'}>Hindi</MenuItem>
                                    <MenuItem value={'hungarian'}>Hungarian</MenuItem>
                                    <MenuItem value={'indonesian'}>Indonesian</MenuItem>
                                    <MenuItem value={'italian'}>Italian</MenuItem>
                                    <MenuItem value={'japanese'}>Japanese</MenuItem>
                                    <MenuItem value={'korean'}>Korean</MenuItem>
                                    <MenuItem value={'latvian'}>Latvian</MenuItem>
                                    <MenuItem value={'lithuanian'}>Lithuanian</MenuItem>
                                    <MenuItem value={'malay'}>Malay</MenuItem>
                                    <MenuItem value={'multilingual (spanish + english)'}>Multilingual (Spanish + English)</MenuItem>
                                    <MenuItem value={'norwegian'}>Norwegian</MenuItem>
                                    <MenuItem value={'polish'}>Polish</MenuItem>
                                    <MenuItem value={'portuguese'}>Portuguese</MenuItem>
                                    <MenuItem value={'portuguese (brazil)'}>Portuguese (Brazil)</MenuItem>
                                    <MenuItem value={'romanian'}>Romanian</MenuItem>
                                    <MenuItem value={'russian'}>Russian</MenuItem>
                                    <MenuItem value={'slovak'}>Slovak</MenuItem>
                                    <MenuItem value={'spanish'}>Spanish</MenuItem>
                                    <MenuItem value={'spanish (latin america)'}>Spanish (Latin America)</MenuItem>
                                    <MenuItem value={'swedish'}>Swedish</MenuItem>
                                    <MenuItem value={'thai'}>Thai</MenuItem>
                                    <MenuItem value={'turkish'}>Turkish</MenuItem>
                                    <MenuItem value={'ukrainian'}>Ukrainian</MenuItem>
                                    <MenuItem value={'vietnamese'}>Vietnamese</MenuItem>
                                </Select>
                                <Typography variant="body1" fontWeight={400} sx={{ mt: 2 }}>
                                    Timezone<span style={{ color: 'red' }}>*</span>
                                </Typography>
                                <Select
                                    value={agentSettingData.timezone}
                                    onChange={(e) => handleInputChange('timezone', e.target.value)}
                                    inputProps={{ 'aria-label': 'Without label' }}
                                    fullWidth
                                    sx={{ borderRadius: '8px' }}
                                >
                                    <MenuItem value="PST">
                                        <AccessTimeIcon fontSize='small' sx={{ marginRight: '4px', color: "#667085" }} />
                                        Pacific Standard Time (PST) UTC-08:00
                                    </MenuItem>
                                    <MenuItem value="PAK">
                                        <AccessTimeIcon fontSize='small' sx={{ marginRight: '4px', color: "#667085" }} />
                                        Pakistan Standard Time (PAK) UTC+05:00
                                    </MenuItem>
                                </Select>

                                <Grid container spacing={2} alignItems="center" sx={{ mt: 2 }}>
                                    <Grid item xs={2}>
                                        <Button variant="outlined" color="error" fullWidth>
                                            Delete
                                        </Button>
                                    </Grid>
                                    <Grid item xs={10} container justifyContent="flex-end" spacing={2}>
                                        <Grid item>
                                            <Button variant="outlined" sx={{ borderColor: "#D0D5DD", color: "#344054" }}>Cancel</Button>
                                        </Grid>
                                        <Grid item>
                                            <Button variant="outlined" color='info' onClick={handleSubmit}>Save Changes</Button>
                                        </Grid>
                                    </Grid>
                                </Grid>
                            </Papper>
                        </Grid>
                    </Grid>
                </Box>
            </Box>
            <ChatAgentModal open={modalOpen} onClose={() => setModalOpen(false)} />
            <SpeakToAgent open={speakToAgentOpen} onClose={() => setSpeakToAgentOpen(false)} />
        </div>
    );
};

export default AgentSettingCreation;
