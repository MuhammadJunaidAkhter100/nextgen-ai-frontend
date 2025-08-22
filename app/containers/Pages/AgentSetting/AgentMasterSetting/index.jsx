/* eslint-disable no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return, operator-linebreak, object-curly-newline, no-tabs, indent */

import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Stack, Typography, Button, Box, ButtonGroup, Snackbar } from '@mui/material';
import { useState } from 'react';
import { AgentV2Apis } from '../../../../api/endpoints/agent-v2';
import SaveIcon from '../assets/saveIcon.png';
import ChatIcon from '../assets/chat-icon.png';
import MicNoneIcon from '@mui/icons-material/MicNone';
import ChatAgentModal from '../Modals/ChatAgentModal';
import SpeakToAgent from '../Modals/SpeakToAgent';
import AgentSettingCreation from './Components/AgentSettingCreation';
import BehaviorSettings from './Components/BehaviorSettings';
import ManageCubes from './Components/ManageCubes';
import Channels from './Components/Channels';
import EndActions from './Components/EndActions';
const AgentMasterSetting = () => {
    const { id } = useParams();
    const [snackbar, setSnackbar] = useState({ open: false, type: "", message: "" });

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };
    const [agentData, setAgentData] = useState()
    const [selected, setSelected] = useState('Agent Settings');
    const [modalOpen, setModalOpen] = useState(false);
    const [directionType, setDirectionType] = useState('inbound');
    const [speakToAgentOpen, setSpeakToAgentOpen] = useState(false);
    const [agentSettingPayload, setAgentSettingPayload] = useState([]);
    const [behaviorSettingPayload, setBehaviorSettingPayload] = useState([]);
    const [endActionPayload, setEndActionPayload] = useState([]);
    const [phoneCallsData, setPhoneCallsData] = useState([])
    const [smsConfigurationData, setSmsConfigurationData] = useState([])
    const [emailConfigurationData, setEmailConfigurationData] = useState([])
    useEffect(() => {
        fetchData();
    }, []);


    const fetchData = async () => {
        try {
            const response = await AgentV2Apis.getAgentDataById(id);
            const agent = response?.data?.agent;
            setAgentData(agent);
            if (agent?.direction) {
                setDirectionType(agent.direction);
            }
            console.log(agent?.direction, 'directionType');
            console.log(agent, 'agent data');
        } catch (error) {
            console.error('Error fetching agent data:', error);
        }
    };
    const handleSelect = (tab) => {
        setSelected(tab);
    };
    const buttonStyles = (type) => ({
        maxWidth: 100,
        borderRadius: "8px",
        height: "32px",
        backgroundColor: directionType == type ? "#F3FAFF" : "trasnparent",
        color: directionType == type ? "info" : "#344054",
    });

    const handleSubmit = async () => {
        const userName = localStorage.getItem('userID');
        let payload = {
            agent_id: id,
            team_id: agentData.teamid,
            user_id: userName,
            active: agentData.active,
            direction: directionType,
            // phone_number: phone_number,
            // sensitivity: sensitivity,
            ...agentSettingPayload,
            ...behaviorSettingPayload,
            ...endActionPayload,
            ...phoneCallsData,
            ...smsConfigurationData,
            ...emailConfigurationData,
        };

        try {
            await AgentV2Apis.updateAgentSettings(payload);
            console.log("Payload sent successfully", payload);
            setSnackbar({ open: true, type: "success", message: "AgentV2 settings updated successfully!" });
        } catch (error) {
            console.log("Error sending payload:", error);
            setSnackbar({ open: true, type: "error", message: "Failed to update settings." });
        } finally {
            console.log("done");
            console.log(payload, 'final payload');
        }
    };



    return (
        <div>
            <Helmet>
                <title>{brand.name} - Blank Page</title>
                <meta name="description" content={brand.desc} />
            </Helmet>
            <Snackbar
               open={snackbar.open}
               autoHideDuration={3000}
               onClose={handleCloseSnackbar}
               anchorOrigin={{ vertical: "top", horizontal: "right" }} 
               message={snackbar.message}
            />
            <Box sx={{ width: '100%' }}>
                <Stack
                    direction={{ sx: "column", sm: "row" }}
                    alignItems="center"
                    gap={5}
                    justifyContent="space-between"
                    sx={{
                        p: 3,
                    }}
                >
                    <Typography variant="h5" fontWeight={600} fontSize={20}>
                        Olivia Rhye
                    </Typography>


                    <Stack gap={2} direction={{ sx: "column", sm: "row" }} alignItems="center">
                        <Box
                            sx={{
                                border: "1px solid #D0D5DD",
                                borderRadius: "8px",
                                p: 0.2,
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 1,
                                backgroundColor: "#FFFFFF"
                            }}
                        >
                            {['inbound', 'outbound', 'Both'].map((type) => (
                                <Button
                                    key={type}
                                    size="small"
                                    color="info"
                                    variant={directionType === type ? 'outlined' : 'text'}
                                    fullWidth
                                    onClick={() => setDirectionType(type)}
                                    sx={buttonStyles(type)}
                                >
                                    {type}
                                </Button>
                            ))}
                        </Box>




                        <Box>
                            <Button size="small" startIcon={<MicNoneIcon />} variant="outlined" sx={{ color: '#344054', border: '1px solid #D0D5DD', borderRadius: '8px' }}
                                onClick={() => setSpeakToAgentOpen(true)}
                            >
                                Speak to agent
                            </Button>
                        </Box>
                        <Box>
                            <Button size="small" variant="outlined" sx={{ color: '#344054', border: '1px solid #D0D5DD', borderRadius: '8px' }}
                                onClick={() => setModalOpen(true)}>
                                <img src={ChatIcon} style={{ width: "16px", height: "15px", marginRight: "4px" }} />     Chat with agent
                            </Button>
                        </Box>

                        <Box>
                            <Button size="small" variant="contained" sx={{ backgroundColor: "#2196F3", color: "#FFFFFF" }} onClick={handleSubmit} >
                                <img src={SaveIcon} style={{ width: "20px", height: "20px", marginRight: "4px", fontWeight: "500" }} />    Save Changes
                            </Button>
                        </Box>
                    </Stack>


                </Stack>
                <Box
                    sx={{
                        border: '1px solid #D0D5DD',
                        borderRadius: '8px',
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        width: "100%",
                    }}
                >
                    <ButtonGroup
                        variant="outlined"
                        sx={{ width: "100%" }}>
                        {['Agent Settings', 'Behavior', 'Manage Cubes', 'Channels', 'End Actions'].map((label) => (
                            <Button
                                key={label}
                                onClick={() => handleSelect(label)}
                                size="large"
                                sx={{
                                    color: selected === label ? '#2196F3' : '#344054',
                                    fontWeight: '500',
                                    fontSize: "14px",
                                    border: { xs: '1px solid #D0D5DD' },
                                    lineHeight: "20px",
                                    backgroundColor: selected === label ? '#F9FAFB' : '#FFFFFF',
                                    width: { xs: '100%', sm: 'auto' },
                                    mb: { xs: 1, sm: 0 }
                                }}
                            >
                                {label}
                            </Button>
                        ))}
                    </ButtonGroup>
                </Box>
                {
                    selected === "Agent Settings" ? (
                        <AgentSettingCreation setAgentSettingPayload={setAgentSettingPayload} agentData={agentData} />
                    ) : selected === "Behavior" ? (
                        <BehaviorSettings setBehaviorSettingData={setBehaviorSettingPayload} agentData={agentData} fetchData={fetchData} />
                    ) : selected === "Manage Cubes" ? (
                        <ManageCubes />
                    ) : selected === "Channels" ? (
                        <Channels agentData={agentData}
                            setPhoneCallsData={setPhoneCallsData}
                            setSmsConfigurationData={setSmsConfigurationData}
                            setEmailConfigurationData={setEmailConfigurationData}
                        />
                    ) : selected === "End Actions" ?
                        (
                            <EndActions setEndActionPayloadData={setEndActionPayload} agentData={agentData} />
                        ) :
                        (
                            <>
                            </>
                        )
                }
            </Box>
            <ChatAgentModal open={modalOpen} onClose={() => setModalOpen(false)} />
            <SpeakToAgent open={speakToAgentOpen} onClose={() => setSpeakToAgentOpen(false)} />

        </div>
    );
};

export default AgentMasterSetting;
