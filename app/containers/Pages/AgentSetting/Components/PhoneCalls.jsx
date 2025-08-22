/* eslint-disable no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return, operator-linebreak, object-curly-newline, no-tabs, indent */

import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Stack, Grid, Typography, Box, TextField, Select, MenuItem, Button } from '@mui/material';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import Slider from '@mui/material/Slider';
import ChatBubble from '../assets/ChatBubble.png'
import LeftArowIcon from '../assets/LeftArowIcon.png'
import MenIcon from '../assets/MenIcon.png'
import PlayAudioIcon from '../assets/PlayAudioIcon.png'
import AntSwitch from '../Common/AntSwitch';
import { Papper } from 'enl-components';

const PhoneCalls = ({ setPhoneCallsData, agentData }) => {
    const [phoneCallsPayload, setPhoneCallsPayload] = useState({
        phone_phone_number: agentData?.phone_phone_number || "+34 5353 3534 355",
        phone_voice_type: agentData?.phone_voice_type || "",
        phone_voice: agentData?.phone_voice || "",
        phone_answer_creativity: agentData?.phone_answer_creativity || "",
        phone_silence_duration: agentData?.phone_silence_duration || "",
        phone_interrupt_sensitivity: agentData?.phone_interrupt_sensitivity || "",
        phone_delay: agentData?.phone_delay || "",
        phone_max_context_no_sound: agentData?.phone_max_context_no_sound || "",
        phone_max_context_answer: agentData?.phone_max_context_answer || "",
        phone_ans_length: agentData?.phone_ans_length || "",
        phone_utterance: agentData?.phone_utterance || "",
        phone_anti_fraud_protection: agentData?.phone_anti_fraud_protection || "",
        phone_concurrent_answer_generation: agentData?.phone_concurrent_answer_generation || "",
        phone_record_call: agentData?.phone_record_call || false,
        phone_user_filters: agentData?.phone_user_filters || false,
        phone_voice_activity_detection: agentData?.phone_voice_activity_detection || false,
        phone_end_call_on_voice_mail: agentData?.phone_end_call_on_voice_mail || false,
        phone_allow_interruptions: agentData?.phone_allow_interruptions || false
    });


    const [tabValue, setTabValue] = useState('1');
    const [showAdvanceSetting, setShowAdvanceSetting] = useState(false);
    const marks = [
        { value: 0, label: '0' },
        { value: 10, label: '10' }
    ];

    const handleTabChange = (event, newValue) => {

        setTabValue(newValue);
    };

    const tabItems = Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        text: `A subtext about the voice`
    }));

    const handleShowAdvanceSetting = () => {
        setShowAdvanceSetting(prev => !prev);
    }
    const handleSubmit = () => {
        console.log(phoneCallsPayload, "phoneCallsPayload")
        setPhoneCallsData(phoneCallsPayload)
    }
    return (
        <div>
            <Helmet>
                <title>{brand.name} - Blank Page</title>
                <meta name="description" content={brand.desc} />
            </Helmet>

            <Box sx={{ width: '100%' }}>
                <Box sx={{ marginTop: "48px" }}>
                    <Typography variant="h6" fontWeight={600} color="#101828">
                        <img src={LeftArowIcon} style={{ width: "19px", height: "19px" }} alt="chat bubble" />    Phone Calls
                    </Typography>
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} style={{ marginTop: "15px" }}>
                        <Grid item xs={12} md={5}>
                            <Typography variant="subtitle2" fontWeight={600} color="#344054">
                                Phone Number
                            </Typography>
                            <Typography variant="body2" color="#667085">
                                Update/Edit the agent details.
                            </Typography>
                        </Grid>
                        <Grid item xs={12} md={7}>
                            <Grid container rowSpacing={1}>
                                <Grid item xs={12} >
                                    <Papper sx={{ minHeight: 'unset !important' }}>
                                        <Typography variant="body1" fontWeight={400} sx={{ margin: '5px 0' }}>
                                            Phone Number  <span style={{ color: '#FF0D11' }}>*</span>
                                        </Typography>
                                        <Select
                                            value={phoneCallsPayload.phone_phone_number}
                                            onChange={(e) => setPhoneCallsPayload(prev => ({

                                                ...prev, phone_phone_number: e.target.value
                                            }))}
                                            inputProps={{ 'aria-label': 'Without label' }}
                                            fullWidth
                                            sx={{ borderRadius: '8px' }}
                                        >
                                            <MenuItem value="English">
                                                Select
                                            </MenuItem>
                                            <MenuItem value="+34 5353 3534 355">+34 5353 3534 355</MenuItem>
                                            <MenuItem value="+34 7453 6134 445">+34 5653 8834 235</MenuItem>
                                            <MenuItem value="+34 5353 3434 875">+34 3453 4234 765</MenuItem>
                                        </Select>
                                        <Typography variant="caption" gutterBottom sx={{ color: "#667085", fontSize: "14px" }}>
                                            This is a hint text to help user
                                        </Typography>
                                    </Papper>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </Box>
                <Box sx={{ marginTop: "48px" }}>
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} style={{ marginTop: "15px" }}>
                        <Grid item xs={12}>
                            <Typography variant="subtitle2" fontWeight={600} color="#344054">
                                Choose a voice
                            </Typography>
                            <Typography variant="body2" color="#667085">
                                Update/Edit the agent details.
                            </Typography>
                        </Grid>
                    </Grid>
                </Box>
                <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} style={{ marginTop: "15px" }}>
                    <Grid item xs={12}>
                        <Papper sx={{ minHeight: 'unset !important', mt: 5 }}>
                            <TabContext value={tabValue}>
                                <Box sx={{ textAlign: 'center' }}>
                                    <TabList
                                        onChange={handleTabChange}
                                        aria-label="lab API tabs example"
                                    >
                                        <Grid container spacing={2}>
                                            <Grid
                                                item
                                                xs={4}
                                                sx={{
                                                    borderBottom: tabValue === '1' ? 2 : 0,
                                                    borderColor: tabValue === '1' ? '#2196F3' : 'transparent',
                                                }}
                                            >
                                                <Tab
                                                    sx={{ color: tabValue === '1' ? '#2196F3' : '#070A13', fontWeight: '700' }}
                                                    label="Recommended"
                                                    value="1"
                                                />
                                            </Grid>
                                            <Grid
                                                item
                                                xs={4}
                                                sx={{
                                                    borderBottom: tabValue === '2' ? 2 : 0,
                                                    borderColor: tabValue === '2' ? '#2196F3' : 'transparent',
                                                }}
                                            >
                                                <Tab
                                                    sx={{ color: tabValue === '2' ? '#2196F3' : '#070A13', fontWeight: '700' }}
                                                    label="Experimental"
                                                    value="2"
                                                />
                                            </Grid>
                                            <Grid
                                                item
                                                xs={4}
                                                sx={{
                                                    borderBottom: tabValue === '3' ? 2 : 0,
                                                    borderColor: tabValue === '3' ? '#2196F3' : 'transparent',
                                                }}
                                            >
                                                <Tab
                                                    sx={{ color: tabValue === '3' ? '#2196F3' : '#070A13', fontWeight: '700' }}
                                                    label="International"
                                                    value="3"
                                                />
                                            </Grid>
                                        </Grid>
                                    </TabList>
                                </Box>

                                {[1, 2, 3].map((tabIndex) => (
                                    <TabPanel key={tabIndex} value={String(tabIndex)} sx={{ textAlign: 'center', pl: 0 }}>
                                        <Grid container spacing={2}>
                                            {tabItems.map((item) => (
                                                <Grid item xs={12} sm={6} md={4} key={item.id}>
                                                    <Stack direction="row" gap={1}>
                                                        <Box sx={{ bgcolor: "#F9F9F9", display: 'flex', p: 3, width: "100%" }}>
                                                            <img src={MenIcon} alt="Men Icon" style={{ width: "20px", height: "20px", marginRight: "8px" }} />
                                                            <Box sx={{ flexGrow: 1, textAlign: "left", display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                                <Box>
                                                                    <Typography variant="body1" fontWeight={500}>
                                                                        Asteria
                                                                    </Typography>
                                                                    <Typography variant="body2" fontWeight={400} sx={{ color: "#070A13", fontSize: "14px" }}>
                                                                        {item.text}
                                                                    </Typography>
                                                                </Box>
                                                                <img src={PlayAudioIcon} alt="Play Audio Icon" style={{ width: "24px", height: "24px" }} />
                                                            </Box>
                                                        </Box>
                                                    </Stack>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </TabPanel>
                                ))}
                            </TabContext>
                        </Papper>

                    </Grid>
                </Grid>

                <Box sx={{ marginTop: "48px" }}>
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} style={{ marginTop: "15px" }}>
                        <Grid item xs={12}>
                            <Typography variant="subtitle2" fontWeight={600} color="#344054">
                                Advanced settings
                            </Typography>
                            <Typography variant="body2" color="#667085">
                                Update/Edit the agent details.
                            </Typography>
                        </Grid>
                    </Grid>
                </Box>
                <Box>
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} style={{ marginTop: "15px" }}>
                        <Grid item xs={12}>
                            <Grid container rowSpacing={1}>
                                <Grid item xs={12} >
                                    <Papper sx={{ minHeight: 'unset !important' }}>
                                        <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0', cursor: "pointer" }} onClick={handleShowAdvanceSetting}>
                                            <MenuIcon sx={{ marginRight: "4px", color: "#667085" }} />Advance Settings
                                        </Typography>
                                    </Papper>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </Box>
                {
                    showAdvanceSetting ?
                        (
                            <>
                                <Box sx={{ display: 'flex', marginTop: "48px" }}>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} md={6}>
                                            <Papper sx={{ minHeight: 'unset !important' }}>
                                                <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                    Answer Creativity   <span style={{ color: '#A21215' }}>*</span>
                                                </Typography>
                                                <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                    Select from 1 to 10 how creative the answer should be
                                                </Typography>

                                                <Slider
                                                    onChange={(e) => setPhoneCallsPayload(prev => ({
                                                        ...prev, phone_answer_creativity: e.target.value
                                                    }
                                                    ))}
                                                    color="info"
                                                    aria-label="Email Signature Length"
                                                    value={phoneCallsPayload.phone_answer_creativity}
                                                    min={0}
                                                    max={10}
                                                    step={0.2}
                                                    marks={marks}
                                                    valueLabelDisplay="on"
                                                />
                                            </Papper>
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <Papper sx={{ minHeight: 'unset !important' }}>
                                                <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                    Speech stop sensitivity <span style={{ color: '#A21215' }}>*</span>
                                                </Typography>
                                                <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                    Select how many words should stop the agent speech
                                                </Typography>
                                                <Slider
                                                    onChange={(e) => setPhoneCallsPayload(prev => ({
                                                        ...prev, phone_speech_stop_sensitivity: e.target.value
                                                    }))}
                                                    color="info"
                                                    aria-label="Email Signature Length"
                                                    value={phoneCallsPayload.phone_speech_stop_sensitivity}
                                                    min={0}
                                                    max={10}
                                                    step={0.2}
                                                    marks={marks}
                                                    valueLabelDisplay="on"
                                                />
                                            </Papper>
                                        </Grid>

                                    </Grid>
                                </Box>
                                <Box sx={{ display: 'flex', marginTop: "48px" }}>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} md={6}>
                                            <Papper sx={{ minHeight: 'unset !important' }}>
                                                <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                    Silence detection delay *
                                                </Typography>
                                                <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                    Trigger the "are you there?" meesage after x seconds    </Typography>
                                                <TextField
                                                    value={phoneCallsPayload.phone_delay}
                                                    onChange={(e) => setPhoneCallsPayload(prev => ({
                                                        ...prev, phone_delay: e.target.value
                                                    }))}
                                                    fullWidth
                                                    sx={{ borderRadius: '8px' }}
                                                    placeholder='Responce Speed '
                                                />
                                            </Papper>
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <Papper sx={{ minHeight: 'unset !important' }}>
                                                <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                    Context Max Token  <span style={{ color: '#A21215' }}>*</span>
                                                </Typography>
                                                <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                    End the call if there is no sound for xx seconds
                                                </Typography>
                                                <TextField
                                                    value={phoneCallsPayload.phone_max_context_answer}
                                                    onChange={(e) => setPhoneCallsPayload(prev => ({
                                                        ...prev, phone_max_context_answer: e.target.value
                                                    }))}
                                                    fullWidth
                                                    sx={{ borderRadius: '8px' }}
                                                    placeholder='Context Max Token '
                                                />
                                            </Papper>
                                        </Grid>
                                    </Grid>
                                </Box>
                                <Box sx={{ display: 'flex', marginTop: "48px" }}>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} md={6}>
                                            <Papper sx={{ minHeight: 'unset !important' }}>
                                                <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                    Context Max Token  <span style={{ color: '#A21215' }}>*</span>
                                                </Typography>
                                                <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                    Determine how much context should be provided for each answer
                                                </Typography>
                                                <TextField
                                                    value={phoneCallsPayload.phone_max_context_no_sound}
                                                    onChange={(e) => setPhoneCallsPayload(prev => ({
                                                        ...prev, phone_max_context_no_sound: e.target.value
                                                    }))}
                                                    fullWidth
                                                    sx={{ borderRadius: '8px' }}
                                                    placeholder='Context Max Token '
                                                />
                                            </Papper>
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <Papper sx={{ minHeight: 'unset !important' }}>
                                                <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                    Ans length
                                                </Typography>
                                                <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                    Limit the maximum no. of words (approximatively) per answer
                                                </Typography>
                                                <TextField
                                                    value={phoneCallsPayload.phone_ans_length}
                                                    onChange={(e) => setPhoneCallsPayload(prev => ({
                                                        ...prev, phone_ans_length: e.target.value
                                                    }))}
                                                    fullWidth
                                                    sx={{ borderRadius: '8px' }}
                                                    placeholder='Responce Speed '
                                                />
                                            </Papper>
                                        </Grid>
                                    </Grid>
                                </Box>
                                <Box sx={{ display: 'flex', marginTop: "48px" }}>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} md={6}>
                                            <Papper sx={{ minHeight: 'unset !important' }}>
                                                <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                    Utterance detection <span style={{ color: '#A21215' }}>*</span>
                                                </Typography>
                                                <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                    How long to wait before a utterance ends (min)
                                                </Typography>
                                                <TextField
                                                    value={phoneCallsPayload.phone_utterance}
                                                    onChange={(e) => setPhoneCallsPayload(prev => ({
                                                        ...prev, phone_utterance: e.target.value
                                                    }))}
                                                    fullWidth
                                                    sx={{ borderRadius: '8px' }}
                                                    placeholder='Context Max Token '
                                                />
                                            </Papper>
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                            <Papper sx={{ minHeight: 'unset !important' }}>
                                                <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                    Concurrent answer generation <span style={{ color: '#A21215' }}>*</span>
                                                </Typography>
                                                <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                    Start generating answer if the pause between words
                                                </Typography>
                                                <TextField
                                                    value={phoneCallsPayload.phone_concurrent_answer_generation}
                                                    onChange={(e) => setPhoneCallsPayload(prev => ({
                                                        ...prev, phone_concurrent_answer_generation: e.target.value
                                                    }))}
                                                    fullWidth
                                                    sx={{ borderRadius: '8px' }}
                                                    placeholder='Responce Speed '
                                                />
                                            </Papper>
                                        </Grid>
                                    </Grid>
                                </Box>
                                <Box sx={{ display: 'flex', marginTop: "48px" }}>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} md={6}>
                                            <Papper sx={{ minHeight: 'unset !important' }}>
                                                <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                    Anti-fraud protection
                                                </Typography>
                                                <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                    Block outgoing calls to the following number types.
                                                </Typography>
                                                <Select
                                                    onChange={(e) => setPhoneCallsPayload(prev => ({
                                                        ...prev, phone_anti_fraud_protection: e.target.value
                                                    }))}
                                                    inputProps={{ 'aria-label': 'Without label' }}
                                                    fullWidth
                                                    value={phoneCallsPayload.phone_anti_fraud_protection}
                                                    sx={{ borderRadius: '8px' }}
                                                    id="demo-multiple-name"

                                                >
                                                    <MenuItem value="callRestriction">
                                                        Leave empty for no outgoing call restrictions.
                                                    </MenuItem>
                                                    <MenuItem value="landline">Land Line</MenuItem>
                                                    <MenuItem value="mobile">Mobile </MenuItem>
                                                    <MenuItem value="fixedVoip">FIxed Voip</MenuItem>
                                                    <MenuItem value="nonFixedVoip">Non FIxed Voip</MenuItem>
                                                    <MenuItem value="perosnal">Personal </MenuItem>
                                                    <MenuItem value="tollFree">Toll Free</MenuItem>
                                                </Select>
                                            </Papper>
                                        </Grid>
                                        <Grid container item xs={12} md={6} spacing={2}>
                                            <Grid item xs={12} >
                                                <Papper sx={{ minHeight: 'unset !important' }}>
                                                    <Stack direction="row" gap={1} sx={{ p: 2 }}>
                                                        <AntSwitch
                                                            checked={phoneCallsPayload.phone_record_call}
                                                            onChange={(event) =>
                                                                setPhoneCallsPayload((prev) => ({
                                                                    ...prev,
                                                                    phone_record_call: event.target.checked
                                                                }))
                                                            }
                                                        />
                                                        <Box>
                                                            <Typography variant="body1" fontWeight={500} >
                                                                Record Call? <span style={{ color: '#A21215' }}>*</span>
                                                            </Typography>
                                                            <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                                Make sure you comply with regulations to record the call.
                                                            </Typography>
                                                        </Box>
                                                    </Stack>
                                                </Papper>
                                            </Grid>

                                            <Grid item xs={12}>
                                                <Papper sx={{ minHeight: 'unset !important' }}>
                                                    <Stack direction="row" gap={1} sx={{ p: 2 }}>
                                                        <AntSwitch defaultChecked
                                                            checked={phoneCallsPayload.phone_user_filters}
                                                            onChange={(event) =>
                                                                setPhoneCallsPayload((prev) => ({
                                                                    ...prev,
                                                                    phone_user_filters: event.target.checked
                                                                }))
                                                            } />
                                                        <Box>
                                                            <Typography variant="body1" fontWeight={500} >
                                                                User filters? <span style={{ color: '#A21215' }}>*</span>
                                                            </Typography>
                                                            <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                                Useful for fast predefined answers like "Uhm."
                                                            </Typography>
                                                        </Box>
                                                    </Stack>
                                                </Papper>
                                            </Grid>

                                            <Grid item xs={12}>
                                                <Papper sx={{ minHeight: 'unset !important' }}>
                                                    <Stack direction="row" gap={1} sx={{ p: 2 }}>
                                                        <AntSwitch checked={phoneCallsPayload.phone_voice_activity_detection}
                                                            onChange={(event) =>
                                                                setPhoneCallsPayload((prev) => ({
                                                                    ...prev,
                                                                    phone_voice_activity_detection: event.target.checked
                                                                }))
                                                            } />
                                                        <Box>
                                                            <Typography variant="body1" fontWeight={500} >
                                                                Voice activity detection <span style={{ color: '#A21215' }}>*</span>
                                                            </Typography>
                                                            <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                                Filters client background noise to allow clearer voice for better speech recognition.
                                                            </Typography>
                                                        </Box>
                                                    </Stack>
                                                </Papper>
                                            </Grid>

                                            <Grid item xs={12}>
                                                <Papper sx={{ minHeight: 'unset !important' }}>
                                                    <Stack direction="row" gap={1} sx={{ p: 2 }}>
                                                        <AntSwitch checked={phoneCallsPayload.phone_end_call_on_voice_mail}
                                                            onChange={(event) =>
                                                                setPhoneCallsPayload((prev) => ({
                                                                    ...prev,
                                                                    phone_end_call_on_voice_mail: event.target.checked
                                                                }))
                                                            } />
                                                        <Box>
                                                            <Typography variant="body1" fontWeight={500} >
                                                                End call on voicemail? <span style={{ color: '#A21215' }}>*</span>
                                                            </Typography>
                                                            <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                                Ends the call immediately if voicemail is detected.
                                                            </Typography>
                                                        </Box>
                                                    </Stack>
                                                </Papper>
                                            </Grid>

                                            <Grid item xs={12}>
                                                <Papper sx={{ minHeight: 'unset !important' }}>
                                                    <Stack direction="row" gap={1} sx={{ p: 2 }}>
                                                        <AntSwitch checked={phoneCallsPayload.phone_allow_interruptions}
                                                            onChange={(event) =>
                                                                setPhoneCallsPayload((prev) => ({
                                                                    ...prev,
                                                                    phone_allow_interruptions: event.target.checked
                                                                }))
                                                            } />
                                                        <Box>
                                                            <Typography variant="body1" fontWeight={500}>
                                                                Allow interruption? <span style={{ color: '#A21215' }}>*</span>
                                                            </Typography>
                                                            <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                                Allows the user to interrupt the AI by speaking over it.
                                                            </Typography>
                                                        </Box>
                                                    </Stack>
                                                </Papper>
                                            </Grid>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </>

                        )
                        :
                        (
                            <>
                            </>
                        )
                }
                <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                    <Button variant="outlined" color="info" onClick={handleSubmit}>
                        Save
                    </Button>
                </Box>
            </Box>
        </div >
    );
};

export default PhoneCalls;