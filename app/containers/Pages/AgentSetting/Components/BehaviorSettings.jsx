
import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Stack, Grid, Typography, Button, Box, TextField, Select, MenuItem, Divider, List, ListItem, ListItemAvatar, Avatar, IconButton } from '@mui/material';
import { useState } from 'react';
import { AgentV2Apis } from '../../../../api/endpoints/agent-v2';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import Infoicon from '../assets/Infoicon.png';
import ErrorInfoIcon from '../assets/ErrorInfoIcon.png';
import AntSwitch from '../Common/AntSwitch';
import AddInstruction from '../Modals/AddInstruction';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import { Papper } from 'enl-components';
import CustomTextField from '../../../../components/DisableTextField/CustomDisableTextField';
const BehaviorSettings = ({ setBehaviorSettingData, agentData, fetchData }) => {
    const [addInstructionOpen, setAddInstructionOpen] = useState(false);
    const [textValue, setTextValue] = useState("");
    const [isDisabled, setIsDisabled] = useState(true);
    const [behaviorData, setBehaviorData] = useState({
        agent_type: agentData?.agent_type || '',
        agent_tone: agentData?.agent_tone || '',
        agent_goal: agentData?.agent_goal || '',
        suggestion: agentData?.suggestion || '',
        greeting: agentData?.greeting || '',
        instruction: agentData?.instruction || '',
        inbound_entrypoint: agentData?.inbound_entrypoint || '',
        outbound_entrypoint: agentData?.outbound_entrypoint || ''
    });


    const handleSubmit = () => {
        console.log(behaviorData, "behaviorData")
        setBehaviorSettingData(behaviorData)
    }
    const deleteInstruction = (id) => {
        try {
            const resp = AgentV2Apis.deleteInstruction(id)

        }
        catch (error) {
            console.log(error)
        }
        finally {
            console.log("instruction delete success")
            fetchData();
        }
    }
    return (
        <div>
            <Helmet>
                <title>{brand.name} - Blank Page</title>
                <meta name="description" content={brand.desc} />
            </Helmet>

            <Box sx={{ width: '100%' }}>
                <Box sx={{ mt: 2 }}>
                    <Typography variant="h6" fontWeight={600} color="#101828">
                        Behavior
                    </Typography>
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} style={{ marginTop: "15px" }}>
                        <Grid item xs={12} md={5}>
                            <Typography variant="subtitle2" fontWeight={600} color="#344054">
                                Behavior Settings
                            </Typography>
                            <Typography variant="body2" color="#667085">
                                Update/Edit the agent details.
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={7}>
                            <Papper sx={{ minHeight: 'unset !important' }}>
                                <Typography variant="body1" fontWeight={400}>
                                    Type<span style={{ color: 'red' }}>*</span>
                                </Typography>
                                <Select
                                    onChange={(e) =>
                                        setBehaviorData((prev) => ({
                                            ...prev,
                                            agent_type: e.target.value,
                                        }))
                                    }
                                    inputProps={{ 'aria-label': 'Without label' }}
                                    fullWidth
                                    value={behaviorData.agent_type}
                                    sx={{ borderRadius: '8px' }}
                                >
                                    <MenuItem value="Sale">Sales representative</MenuItem>
                                    <MenuItem value="Support">Support representative</MenuItem>
                                </Select>

                                <Typography variant="body1" fontWeight={400} sx={{ mt: 2 }}>
                                    Tone<span style={{ color: 'red' }}>*</span>
                                </Typography>
                                <Select
                                    onChange={(e) =>
                                        setBehaviorData((prev) => ({
                                            ...prev,
                                            agent_tone: e.target.value,
                                        }))
                                    }
                                    inputProps={{ 'aria-label': 'Without label' }}
                                    fullWidth
                                    value={behaviorData.agent_tone}
                                    sx={{ borderRadius: '8px' }}
                                >
                                    <MenuItem value="Professional">Professional</MenuItem>
                                    <MenuItem value="French">French</MenuItem>
                                    <MenuItem value="English">English</MenuItem>
                                </Select>

                                <Typography variant="body1" fontWeight={400} sx={{ mt: 2 }}>
                                    Goal<span style={{ color: 'red' }}>*</span>
                                </Typography>
                                <TextField
                                    onChange={(e) =>
                                        setBehaviorData((prev) => ({
                                            ...prev,
                                            agent_goal: e.target.value,
                                        }))
                                    }
                                    value={behaviorData.agent_goal}
                                    fullWidth
                                    sx={{
                                        '& .MuiOutlinedInput-root': { borderRadius: '8px' },
                                    }}
                                    placeholder='Enter your goal'
                                />
                            </Papper>
                        </Grid>
                    </Grid>
                </Box>

                <Box sx={{ mt: 2 }}>
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} >
                        <Grid item xs={12} md={5}>
                            <Typography variant="subtitle2" fontWeight={600} color="#344054">
                                Greeting
                            </Typography>
                            <Typography variant="body2" color="#667085">
                                Update/Edit the agent details.
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={7}>
                            <Grid container rowSpacing={1}>
                                <Grid item xs={12} >
                                    <Papper sx={{ minHeight: 'unset !important' }}>
                                        <Typography variant="body1" fontWeight={400} >
                                            Suggestions
                                        </Typography>
                                        <CustomTextField
                                            onChange={(e) =>
                                                setBehaviorData((prev) => ({
                                                    ...prev,
                                                    suggestion: e.target.value,
                                                }))
                                            }
                                            disabled={isDisabled}
                                            onUpdate={(newValue) => setTextValue(newValue)}
                                            placeholder="Notes for Component One"
                                            value={behaviorData.suggestion}
                                        />

                                        <Typography variant="caption" gutterBottom sx={{ color: "#667085", fontSize: "14px" }}>
                                            This is a hint text to help user.
                                        </Typography>
                                        <Typography variant="body1" fontWeight={400} sx={{ mt: 2 }}>
                                            Bio
                                        </Typography>
                                        <TextareaAutosize
                                            onChange={(e) =>
                                                setBehaviorData((prev) => ({
                                                    ...prev,
                                                    greeting: e.target.value,
                                                }))
                                            }
                                            minRows={4}
                                            placeholder="You are a cheerful helpful assistant"
                                            value={behaviorData.greeting}
                                            style={{
                                                width: '100%',
                                                marginTop: '8px',
                                                padding: '8px',
                                                borderRadius: '8px',
                                                borderColor: '#D0D5DD',
                                                borderWidth: '1px',
                                                fontFamily: 'inherit',
                                                fontSize: '16px',
                                                resize: 'none',
                                            }}
                                        />

                                        <Typography variant="caption" gutterBottom sx={{ color: "#667085", fontSize: "14px" }}>
                                            275 characters left
                                        </Typography>
                                        <Grid container sx={{ mt: 2, borderTop: "1px solid #D0D5DD" }}>
                                            <Grid item xs={12} container justifyContent="flex-end" spacing={2} sx={{ mt: 1 }}>
                                                <Grid item>
                                                    <Button variant="outlined" sx={{ minWidth: 'unset', }} onClick={() => setIsDisabled(prev => !prev)}>
                                                        {isDisabled ? 'Update' : 'Save'}
                                                    </Button>
                                                </Grid>
                                            </Grid>
                                        </Grid>
                                    </Papper>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </Box>
                <Box sx={{ mt: 2 }}>
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} sx={{ mt: 2 }}>
                        <Grid item xs={12} md={5}>
                            <Typography variant="subtitle2" fontWeight={600} color="#344054">
                                Bot Instructions & Guidelines
                            </Typography>
                            <Typography variant="body2" color="#667085">
                                Update/Edit the agent details.
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={7}>
                            <Papper sx={{ minHeight: 'unset !important' }}>

                                <List sx={{ padding: "0px" }}>
                                    {agentData?.instructions_objects.map((item, key) => (
                                        <ListItem key={key} sx={{ padding: "0px" }}
                                            secondaryAction={
                                                <IconButton edge="end" aria-label="delete" sx={{ mt: 2 }} onClick={() => deleteInstruction(item.id)}>
                                                    <DeleteIcon />
                                                </IconButton>
                                            }
                                        >
                                            <ListItemAvatar>
                                                <Avatar src={Infoicon} alt="Info icon" sx={{ width: 48, height: 48 }} />
                                            </ListItemAvatar>
                                            <Typography
                                                sx={{
                                                    color: '#667085',
                                                    lineHeight: "20px",
                                                    fontWeight: "600",
                                                    fontSize: "14px",
                                                }}
                                            >
                                                {item.name}
                                            </Typography>
                                        </ListItem>
                                    ))}
                                </List>


                                <Box sx={{ display: "flex", justifyContent: "flex-start", mt: 2 }}>
                                    <Button
                                        onClick={() => setAddInstructionOpen(true)}
                                        size="large"
                                        startIcon={<AddIcon />}
                                        sx={{
                                            backgroundColor: "#2196F3",
                                            color: "#FFFFFF",
                                            "&:hover": {
                                                backgroundColor: "#1976D2",
                                            },
                                        }}
                                    >
                                        Add Instructions
                                    </Button>
                                </Box>

                                {/* Divider */}
                                <Divider sx={{ my: 3 }} />

                                {/* Save Button */}
                                <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                                    <Button variant="outlined" color="info" onClick={handleSubmit}>
                                        Save
                                    </Button>
                                </Box>
                            </Papper>
                        </Grid>


                    </Grid>
                </Box>
                <Box sx={{ mt: 2 }}>
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} sx={{ mt: 2 }}>
                        <Grid item xs={12} md={5}>
                            <Typography variant="subtitle2" fontWeight={600} color="#344054">
                                Bot Instructions & Guidelines
                            </Typography>
                            <Typography variant="body2" color="#667085">
                                Update/Edit the agent details.
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={7}>
                            <Papper sx={{ minHeight: 'unset !important' }}>
                                <Stack direction="row" gap={1}>
                                    <AntSwitch defaultChecked sx={{ mt: 0.4 }} />
                                    <Typography
                                        sx={{
                                            color: '#344054',
                                            lineHeight: "20px",
                                            fontSize: "14px",
                                            fontWeight: "500"
                                        }}
                                    // variant="h5"
                                    >
                                        Say Greeting and let the Al answer general questions and choose freely between workflow (Default).
                                    </Typography>
                                </Stack>
                                <Stack direction="row" gap={2} alignItems="center" sx={{ mt: 2 }}>
                                    <img src={Infoicon} alt="Info icon" style={{ width: "48px", height: "48px" }} />

                                    <Typography
                                        sx={{
                                            color: '#667085',
                                            lineHeight: "20px",
                                            fontSize: "14px",
                                            fontWeight: "400"
                                        }}
                                    >
                                        This is the default behavior. The bot will greet the caller with the greeting you set above, chat freely with the caller, and then,
                                        if a matching trigger is detected, choose a workflow based on the caller's input.
                                    </Typography>
                                </Stack>

                                <Typography variant="subtitle2" sx={{ my: 3, alignSelf: "center", textAlign: "center" }}>or</Typography>
                                <Typography variant="body1" fontWeight={400} sx={{ mt: 2 }}>
                                    Select Inbound Entrypoint
                                </Typography>
                                <Select
                                    onChange={(e) =>
                                        setBehaviorData((prev) => ({
                                            ...prev,
                                            inbound_entrypoint: e.target.value, // Update selectinboundEntryPoint
                                        }))
                                    }
                                    value={behaviorData.inbound_entrypoint} // Bind the state value to the select dropdown
                                    inputProps={{ 'aria-label': 'Without label' }}
                                    fullWidth
                                    sx={{
                                        borderRadius: '8px',
                                        '& .MuiSelect-icon': {
                                            color: 'rgba(0, 0, 0, 0.54)', // Optional: Custom icon color for dropdown arrow
                                        },
                                    }}
                                >
                                    <MenuItem value="InboundPoint1">InboundPoint1</MenuItem>
                                    <MenuItem value="InboundPoint2">InboundPoint2</MenuItem>
                                </Select>

                                <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                                    <Button variant="outlined" color="info" onClick={handleSubmit}>
                                        Save
                                    </Button>
                                </Box>
                            </Papper>
                        </Grid>

                    </Grid>
                </Box>
                <Box sx={{ mt: 2 }}>
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} sx={{ mt: 2 }}>
                        <Grid item xs={12} md={5}>
                            <Typography variant="subtitle2" fontWeight={600} color="#344054">
                                Bot Instructions & Guidelines
                            </Typography>
                            <Typography variant="body2" color="#667085">
                                Update/Edit the agent details.
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={7}>
                            <Papper sx={{ minHeight: 'unset !important' }}>

                                <Stack direction="row" gap={2} alignItems="center">
                                    <img src={ErrorInfoIcon} alt="Info icon" style={{ width: "48px", height: "48px" }} />

                                    <Typography
                                        sx={{
                                            color: '#667085',
                                            lineHeight: "20px",
                                            fontSize: "14px",
                                            fontWeight: "400"
                                        }}
                                    >
                                        If you don't see your desired workflow here, you may need to enable it and ensure it's set to
                                    </Typography>
                                </Stack>
                                <Typography variant="body1" fontWeight={400} sx={{ mt: 2 }}>
                                    Outbound Entrypoint
                                </Typography>
                                <Select
                                    onChange={(e) =>
                                        setBehaviorData((prev) => ({
                                            ...prev,
                                            outbound_entrypoint: e.target.value,
                                        }))
                                    }
                                    value={behaviorData.outbound_entrypoint}
                                    inputProps={{ 'aria-label': 'Without label' }}
                                    fullWidth
                                    sx={{ borderRadius: '8px' }}
                                >
                                    <MenuItem value="OutboundPoint1">OutboundPoint1</MenuItem>
                                    <MenuItem value="OutboundPoint2">OutboundPoint2</MenuItem>
                                </Select>
                                <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                                    <Button variant="outlined" color="info" onClick={handleSubmit}>
                                        Save
                                    </Button>
                                </Box>
                            </Papper>
                        </Grid>

                    </Grid>
                </Box>

            </Box>
            <AddInstruction open={addInstructionOpen} onClose={() => setAddInstructionOpen(false)} fetchData={fetchData} agentId={agentData?.id} />
        </div>
    );
};

export default BehaviorSettings;