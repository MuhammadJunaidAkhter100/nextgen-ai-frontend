/* eslint-disable no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return, operator-linebreak, object-curly-newline, no-tabs, indent */

import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Stack, Grid, Typography, Button, Box, TextField, Select, MenuItem, ButtonGroup, Paper } from '@mui/material';
import { useState } from 'react';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import { Papper } from 'enl-components';
import CustomTextField from '../../../../../../components/DisableTextField/CustomDisableTextField';

const WebPages = ({ teamId,setWebPages }) => {
    const [textValue, setTextValue] = useState("Initial value");
    const [isDisabled, setIsDisabled] = useState(true);

    const handleUpdateClick = () => {
        setIsDisabled(prev => !prev);
    };
    return (
        <div>
            <Box sx={{ width: '100%' }}>
                <Typography variant="h5" fontWeight={500} fontSize={20}>
                    Text References
                </Typography>
                <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }} style={{ marginTop: "15px" }}>
                    <Grid item xs={12} md={5} sm={5}>
                        <Typography variant="subtitle2" fontWeight={600} color="#344054">
                            Web Pages
                        </Typography>
                        <Typography variant="body2" color="#667085" sx={{ lineHeight: "24px" }}>
                            Web Page References use your webpages that have information relevant to your ousiness.
                            ecnowin will automatically scrape your webpage to aaa new Intormation to your agents knowleage base.
                        </Typography>
                    </Grid>
                    <Grid item xs={12} md={7} sm={7}>
                        <Grid container rowSpacing={1}>
                            <Grid item xs={12} >
                                <Papper sx={{ minHeight: 'unset !important' }}>
                                    <Typography variant="body1" fontWeight={500} gutterBottom sx={{ mt: 1 }}>
                                        Name <span style={{ color: 'red' }}>*</span>
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        sx={{
                                            '& .MuiOutlinedInput-root': { borderRadius: '8px' },
                                        }}
                                    />
                                    <Typography variant="body1" fontWeight={500} gutterBottom sx={{ mt: 1 }}>
                                        URL
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        sx={{
                                            '& .MuiOutlinedInput-root': { borderRadius: '8px' },
                                        }}
                                        placeholder='autocalls.autocalls.ai'
                                    />
                                    <Typography variant="body1" fontWeight={500} sx={{ mt: 1 }}>
                                        Notes
                                    </Typography>
                                    <TextareaAutosize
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
                                    <Grid container spacing={2} alignItems="center" sx={{ mt: 1, borderTop: "1px solid #D0D5DD" }}>
                                        <Grid item xs={12} container justifyContent="flex-end" spacing={2}>
                                            <Grid item>
                                                <Button variant="outlined" color='info'>Add</Button>
                                            </Grid>
                                        </Grid>
                                    </Grid>
                                </Papper>
                                <Papper sx={{ minHeight: 'unset !important', mt: 1 }}>
                                    <Typography variant="body1" fontWeight={500} >
                                        Question
                                    </Typography>
                                    <CustomTextField
                                        defaultValue={"Hello! My name is John from Example Business, I'm a virtual receptionist.You can speak to me in normal sentences. How can I help you today?"}
                                        disabled={isDisabled}
                                        onUpdate={setTextValue}
                                        placeholder="Question"
                                    />
                                    <Typography variant="body1" fontWeight={500} gutterBottom sx={{ mt: 1 }}>
                                        URL
                                    </Typography>
                                     <CustomTextField
                                        defaultValue={"autocalls.autocalls.ai"}
                                        disabled={isDisabled}
                                        onUpdate={setTextValue}
                                        placeholder="Enter URL"
                                    />
                                    <Typography variant="body1" fontWeight={500} sx={{ mt: 1 }}>
                                        Notes
                                    </Typography>
                                    <CustomTextField
                                        defaultValue={"Web Page References use your webpages that have information relevant to your business. Ecnowin will automatically scrape your webpage to add new information to your agents' knowledge base."}
                                        disabled={isDisabled}
                                        onUpdate={setTextValue}
                                        placeholder="Enter URL"
                                    />


                                    <Grid container spacing={2} alignItems="center" sx={{ mt: 2, borderTop: "1px solid #D0D5DD" }}>
                                        <Grid item xs={12} container justifyContent="flex-end" spacing={2} sx={{ mt: 1 }}>
                                            <Grid item >
                                                <Button variant="outlined" sx={{ minWidth: 'unset', }} onClick={handleUpdateClick}>
                                                    {isDisabled ? 'Update' : 'Save'}
                                                </Button>                                            </Grid>
                                            <Grid item>
                                                <Button variant="outlined" color="error">Delete</Button>
                                            </Grid>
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

export default WebPages