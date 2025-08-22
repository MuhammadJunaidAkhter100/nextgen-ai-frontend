/* eslint-disable no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return, operator-linebreak, object-curly-newline, no-tabs, indent */

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import brand from 'enl-api/dummy/brand';
import { Stack, Grid, Typography, Button, Box, TextField, Select, MenuItem, ButtonGroup, Paper } from '@mui/material';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import { Papper } from 'enl-components';

const Configuration = ({ teamId,setConfigurationsPayload }) => {
    const [configurationData, setConfigrationData] = useState(
        {
            team_id: teamId,
            name: "",
            description: "",
        }
    )
    const submitConfigurationData = async () => {
        setConfigurationsPayload(configurationData)
    };

    return (
        <div>
            <Box sx={{ width: '100%' }}>
                <Typography variant="h5" fontWeight={500} fontSize={20}>
                    Configurations
                </Typography>
                <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }} style={{ marginTop: "15px" }}>
                    <Grid item xs={12} md={5} sm={5}>
                        <Typography variant="subtitle2" fontWeight={600} color="#344054">
                            Edit Knowledge Base
                        </Typography>
                        <Typography variant="body2" color="#667085" sx={{ lineHeight: "24px" }}>
                            A knowledge base contains information about a certain topic. For examnle Corvice Knowledae Race Internal
                            Comnanv Nata ote Vour AI agent will be able to use this knowledge base to answer questions.
                        </Typography>
                    </Grid>
                    <Grid item xs={12} md={7} sm={7}>
                        <Grid container rowSpacing={1}>
                            <Grid item xs={12} >
                                <Papper sx={{ minHeight: 'unset !important' }}>
                                    <Typography variant="body1" fontWeight={500} gutterBottom>
                                        Name<span style={{ color: 'red' }}>*</span>
                                    </Typography>
                                    <TextField
                                        onChange={(e) =>
                                            setConfigrationData((prev) => ({
                                                ...prev,
                                                name: e.target.value,
                                            }))
                                        }
                                        fullWidth
                                        sx={{
                                            '& .MuiOutlinedInput-root': { borderRadius: '8px' },
                                        }}
                                    />
                                    <Typography variant="body1" fontWeight={500} sx={{ mt: 1 }} >
                                        Description
                                    </Typography>
                                    <TextareaAutosize
                                        onChange={(e) =>
                                            setConfigrationData((prev) => ({
                                                ...prev,
                                                description: e.target.value,
                                            }))
                                        }
                                        minRows={4}
                                        placeholder='You are a cheerful helpful assistant'
                                        style={{
                                            width: '100%',
                                            marginTop: '8px',
                                            padding: '8px',
                                            borderRadius: '8px',
                                            borderColor: '#D0D5DD',
                                            fontFamily: 'inherit',
                                            fontSize: '16px'
                                        }}
                                    />
                                    <Typography variant="caption" gutterBottom sx={{ color: "#667085", fontSize: "14px" }}>
                                        275 characters left
                                    </Typography>

                                    <Grid container sx={{ mt: 2, borderTop: "1px solid #D0D5DD" }}>
                                        <Grid item xs={12} container justifyContent="flex-end" spacing={2} sx={{ mt: 2 }}>
                                            <Button variant="outlined" color='info' onClick={submitConfigurationData}>Add</Button>
                                        </Grid>
                                    </Grid>
                                </Papper>
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Box>
        </div>
    )
}

export default Configuration