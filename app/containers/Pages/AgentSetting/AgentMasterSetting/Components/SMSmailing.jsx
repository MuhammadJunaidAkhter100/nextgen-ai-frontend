/* eslint-disable no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return, operator-linebreak, object-curly-newline, no-tabs, indent */

import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Grid, Typography, Box, TextField, Select, MenuItem, Button } from '@mui/material';
import { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import Slider from '@mui/material/Slider';
import ChatBubble from '../../assets/ChatBubble.png'
import { Papper } from 'enl-components';
import LeftArowIcon from '../../assets/LeftArowIcon.png'

// commit 
const SMSmailing = ({ setSmsConfigurationData, agentData, setActiveChannel }) => {
    const [showAdvanceSetting, setShowAdvanceSetting] = useState(false);
    const [smsPayload, setSmsPayload] = useState({
        sms_phone_number: agentData?.sms_phone_number || "+34 5353 3534 355",
        sms_email_signature: agentData?.sms_email_signature || "",
        sms_anwser_creativity: agentData?.sms_anwser_creativity || "",
        sms_ans_length: agentData?.sms_ans_length || "",
        sms_max_context_answer: agentData?.sms_max_context_answer || "",
        sms_response_speed: agentData?.sms_response_speed || "",
        sms_anti_fraud_protection: agentData?.sms_anti_fraud_protection || "landline"
    });


    const marks = [
        { value: 0, label: '0' },
        { value: 10, label: '10' }
    ];
    const handleSubmit = () => {
        console.log(smsPayload);
        setSmsConfigurationData(smsPayload)
    }
    const handleShowAdvanceSetting = () => {
        setShowAdvanceSetting(prev => !prev);
    }
    return (
        <div>
            <Helmet>
                <title>{brand.name} - Blank Page</title>
                <meta name="description" content={brand.desc} />
            </Helmet>

            <Box sx={{ width: '100%' }}>
                <Box sx={{ marginTop: "48px" }}>
                    <Typography
                        variant="h6"
                        fontWeight={600}
                        color="#101828"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                        }}
                    >
                        <img
                            src={LeftArowIcon}
                            style={{ width: "19px", height: "19px", cursor: "pointer" }}
                            alt="chat bubble"
                            onClick={() => setActiveChannel("")}
                        />

                        {/* <img src={ChatBubble} style={{ width: "19px", height: "19px" }} alt="chat bubble" />   */}
                          SMS Configuration Messages
                    </Typography>
                    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }} style={{ marginTop: "15px" }}>
                        <Grid item xs={5}>
                            <Typography variant="subtitle2" fontWeight={600} color="#344054">
                                Phone Number
                            </Typography>
                            <Typography variant="body2" color="#667085">
                                Update/Edit the agent details.
                            </Typography>
                        </Grid>
                        <Grid item xs={7}>
                            <Grid container rowSpacing={1}>
                                <Grid item xs={12} >
                                    <Papper sx={{ minHeight: 'unset !important' }}>
                                        <Typography variant="body1" fontWeight={400} sx={{ margin: '5px 0' }}>
                                            Phone number  <span style={{ color: '#FF0D11' }}>*</span>
                                        </Typography>
                                        <TextField
                                        value={agentData.sms_phone_number}
                                        onChange={(e) => setSmsPayload(prev => ({
                                            ...prev, sms_phone_number: e.target.value
                                        }))}
                                            fullWidth
                                            sx={{ borderRadius: '8px' }}
                                            placeholder='Phone number'
                                        />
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
                        <Grid item xs={5}>
                            <Typography variant="subtitle2" fontWeight={600} color="#344054">
                                Email Account
                            </Typography>
                            <Typography variant="body2" color="#667085">
                                Update/Edit the agent details.
                            </Typography>
                        </Grid>
                        <Grid item xs={7}>
                            <Grid container rowSpacing={1}>
                                <Grid item xs={12} >
                                    <Papper sx={{ minHeight: 'unset !important' }}>
                                        <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                            Email Signature <span style={{ color: '#A21215' }}>*</span>
                                        </Typography>
                                        <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                            A Signature to add to the end of each Email being send out
                                        </Typography>
                                        <TextField
                                            value={smsPayload.sms_email_signature}
                                            onChange={(e) => setSmsPayload(prev => ({
                                                ...prev, sms_email_signature: e.target.value
                                            }))}
                                            fullWidth
                                            sx={{ borderRadius: '8px' }}
                                            placeholder='Email Signature'
                                        />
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
                                        <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }} onClick={handleShowAdvanceSetting}>
                                            <MenuIcon sx={{ marginRight: "4px", color: "#667085" }} />Settings
                                        </Typography>
                                    </Papper>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </Box>
                {
                    showAdvanceSetting ? (
                        <>
                            <Box sx={{ display: 'flex', marginTop: "48px" }}>
                                <Grid container spacing={2}>
                                    <Grid item xs={6} >
                                        <Papper sx={{ minHeight: 'unset !important' }}>
                                            <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                Answer Creativity   <span style={{ color: '#A21215' }}>*</span>
                                            </Typography>
                                            <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                Select from 1 to 10 how creative the answer should be
                                            </Typography>
                                            <Slider
                                                onChange={(e) => setSmsPayload(prev => ({
                                                    ...prev, sms_anwser_creativity: e.target.value
                                                }))}
                                                color="info"
                                                aria-label="Email Signature Length"
                                                value={smsPayload.sms_anwser_creativity}
                                                min={0}
                                                max={10}
                                                step={0.2}
                                                marks={marks}
                                                valueLabelDisplay="on"
                                            />
                                        </Papper>
                                    </Grid>
                                    <Grid item xs={6} >
                                        <Papper sx={{ minHeight: 'unset !important' }}>
                                            <Typography variant="body1" fontWeight={400} sx={{ margin: '5px 0' }}>
                                                Answer Length   <span style={{ color: '#A21215' }}>*</span>
                                            </Typography>
                                            <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                Limit the maximum no. of words (approximately) per answer                                 </Typography>
                                            <TextField
                                                onChange={(e) => setSmsPayload(prev => ({
                                                    ...prev, sms_ans_length: e.target.value
                                                }))}
                                                value={smsPayload.sms_ans_length}
                                                fullWidth
                                                sx={{ borderRadius: '8px' }}
                                                placeholder='Answer Length '
                                            />
                                        </Papper>
                                    </Grid>
                                </Grid>
                            </Box>
                            <Box sx={{ display: 'flex', marginTop: "48px" }}>
                                <Grid container spacing={2}>
                                    <Grid item xs={6} >
                                        <Papper sx={{ minHeight: 'unset !important' }}>
                                            <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                Context Max Token  <span style={{ color: '#A21215' }}>*</span>
                                            </Typography>
                                            <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                Determine how much context should be provided for each answer
                                            </Typography>
                                            <TextField
                                                onChange={(e) => setSmsPayload(prev => ({
                                                    ...prev, sms_max_context_answer: e.target.value
                                                }))}
                                                value={smsPayload.sms_max_context_answer}
                                                fullWidth
                                                sx={{ borderRadius: '8px' }}
                                                placeholder='Context Max Token '
                                            />
                                        </Papper>
                                    </Grid>
                                    <Grid item xs={6} >
                                        <Papper sx={{ minHeight: 'unset !important' }}>
                                            <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                Response Speed
                                            </Typography>
                                            <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                The amount of time to wait between each response in ms                                                                 </Typography>
                                            <TextField
                                                onChange={(e) => setSmsPayload(prev => ({
                                                    ...prev, sms_response_speed: e.target.value
                                                }))}
                                                value={smsPayload.sms_response_speed}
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
                                    <Grid item xs={6} >
                                        <Papper sx={{ minHeight: 'unset !important' }}>
                                            <Typography variant="body1" fontWeight={500} sx={{ margin: '5px 0' }}>
                                                Anti-fraud protection                                </Typography>
                                            <Typography variant="h6" fontWeight={400} sx={{ color: "#667085", fontSize: "14px" }}>
                                                Block outgoing calls to the following number types.
                                            </Typography>
                                            <Select
                                                value={smsPayload.sms_anti_fraud_protection}
                                                onChange={(e) => setSmsPayload(prev => ({
                                                    ...prev, sms_anti_fraud_protection: e.target.value
                                                }))}
                                                inputProps={{ 'aria-label': 'Without label' }}
                                                fullWidth
                                                sx={{ borderRadius: '8px' }}
                                                id="demo-multiple-name"

                                            >
                                                <MenuItem value="callRestriction">
                                                    Leave empty for no outgoing call restrictions.
                                                </MenuItem>
                                                <MenuItem value="enabled">enabled</MenuItem>
                                                <MenuItem value="landline">Land Line</MenuItem>
                                                <MenuItem value="mobile">Mobile </MenuItem>
                                                <MenuItem value="fixedVoip">FIxed Voip</MenuItem>
                                                <MenuItem value="nonFixedVoip">Non FIxed Voip</MenuItem>
                                                <MenuItem value="perosnal">Personal </MenuItem>
                                                <MenuItem value="tollFree">Toll Free</MenuItem>
                                            </Select>
                                        </Papper>
                                    </Grid>
                                </Grid>

                            </Box></>
                    ) :
                        (
                            <></>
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

export default SMSmailing;
