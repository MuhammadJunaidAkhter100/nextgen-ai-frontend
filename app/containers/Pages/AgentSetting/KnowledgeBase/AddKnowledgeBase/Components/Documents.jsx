/* eslint-disable no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return, operator-linebreak, object-curly-newline, no-tabs, indent */

import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import {
    Stack, Grid, Typography, Button, Box, TextField,
    Paper, IconButton, LinearProgress, Avatar
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import TextareaAutosize from '@mui/material/TextareaAutosize';
// import FileUpload from '../../../../../../../app/components/FileUpload/FileUpload';
import UploadIcon from '../../../assets/UploadIcon.png';
import DocumentFile from '../../../assets/DocumentFile.png';
import { Papper } from 'enl-components';
import { KnowledgeBaseApis } from '../../../../../../api/endpoints/knowledge-base';

const Documents = ({ teamId }) => {
    const [files, setFiles] = useState([{ name: "Sample File.pdf", size: "1.2 MB", src: UploadIcon }]);
    const [uploadProgress, setUploadProgress] = useState(100);
    const [isDisabled, setIsDisabled] = useState(true);

    const handleUpdateClick = () => {
        setIsDisabled(prev => !prev);
    };
    const handleDelete = (index) => {
        const newFiles = [...files];
        newFiles.splice(index, 1);
        setFiles(newFiles);
    };

    return (
        <Box sx={{ width: '100%' }}>
            <Typography variant="h5" fontWeight={500} fontSize={20}>
                Text References
            </Typography>
            <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }} sx={{ mt: 2 }}>
                <Grid item xs={12} md={5} sm={5}>
                    <Typography variant="subtitle2" fontWeight={600} color="#344054">
                        Documents
                    </Typography>
                    <Typography variant="body2" color="#667085" sx={{ lineHeight: "24px" }}>
                        Document References use your documents that have information relevant to your business.
                        echowin will automatically read your document to add new information to your agent's knowledge base.
                    </Typography>
                </Grid>
                <Grid item xs={12} md={7} sm={7}>
                    <Papper sx={{ minHeight: 'unset !important' }}>
                        <Typography variant="body1" fontWeight={500} gutterBottom>
                            Name <span style={{ color: 'red' }}>*</span>
                        </Typography>
                        <TextField
                            fullWidth
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                        />
                        {/* <FileUpload /> */}
                        <Typography variant="body1" fontWeight={500} sx={{ mt: 2 }}>
                            Notes
                        </Typography>
                        <TextareaAutosize
                            minRows={4}
                            placeholder='You are a cheerful, helpful assistant.'
                            style={{
                                width: '100%', marginTop: '8px', padding: '8px',
                                borderRadius: '8px', borderColor: '#D0D5DD',
                                fontFamily: 'inherit', fontSize: '16px'
                            }}
                        />
                        <Typography variant="caption" gutterBottom sx={{ color: "#667085", fontSize: "14px" }}>
                            275 characters left
                        </Typography>
                        <Grid container sx={{ mt: 2, borderTop: "1px solid #D0D5DD" }}>
                            <Grid item xs={12} container justifyContent="flex-end" spacing={2} sx={{ mt: 2 }}>
                                <Button variant="outlined" color='info'>Add</Button>
                            </Grid>
                        </Grid>
                    </Papper>
                    <Papper sx={{ minHeight: 'unset !important', mt: 2 }}>
                        <Typography variant="body1" fontWeight={500}>
                            Sample Document Name
                        </Typography>
                        {files.map((file, index) => (
                            <Paper
                                key={index}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    marginTop: '16px',
                                    border: '1px solid #40C4FF',
                                    borderRadius: '8px',
                                    p: 1, mt: 1
                                    // minHeight: 'unset !important'
                                }}
                            >
                                <img src={DocumentFile} alt="Document Icon" style={{ width: '40px', height: '40px', marginRight: '12px' }} />

                                <Box style={{ flexGrow: 1, position: 'relative' }}>
                                    <Avatar
                                        sx={{
                                            position: 'absolute',
                                            top: 0,
                                            right: 0,
                                            width: 23,
                                            height: 23,
                                            backgroundColor: '#40C4FF'
                                        }}
                                    >
                                        <CheckIcon fontSize='small' />
                                    </Avatar>

                                    <Typography variant="body2" style={{ fontWeight: 500 }}>{file.name}</Typography>
                                    <Typography variant="caption" color="textSecondary">{file.size}</Typography>
                                    <Box style={{ width: '100%', display: 'flex', alignItems: 'center' }}>
                                        <LinearProgress
                                            variant="determinate"
                                            value={uploadProgress}
                                            sx={{
                                                flexGrow: 1,
                                                height: 6,
                                                borderRadius: 5,
                                                '& .MuiLinearProgress-bar': {
                                                    backgroundColor: '#40C4FF',
                                                },
                                            }}
                                        />
                                        <Typography variant="body2" sx={{ ml: '8px' }}>
                                            {uploadProgress}%
                                        </Typography>
                                    </Box>
                                </Box>
                            </Paper>
                        ))}

                        <Typography variant="body1" fontWeight={500} sx={{ mt: 1 }}>
                            Notes
                        </Typography>
                        <TextField
                            fullWidth
                            multiline
                            disabled={isDisabled}
                            placeholder="Notes"
                            defaultValue="Web Page References use your webpages that have information relevant to your business. Ecnowin will automatically scrape your webpage to add new information to your agents' knowledge base."
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: '#F7F7F7',
                                    border: '1px solid #D0D5DD',
                                    borderRadius: '8px',
                                    p: 0,
                                    color: '#515B6F',
                                    lineHeight: '24px',
                                    fontWeight: 500,
                                },
                                '& .MuiOutlinedInput-notchedOutline': {
                                    border: 'none',
                                },
                                '& .Mui-disabled': {
                                    WebkitTextFillColor: '#515B6F',
                                },
                            }}
                        />
                        <Grid container sx={{ mt: 2, borderTop: "1px solid #D0D5DD" }}>
                            <Grid item xs={12} container justifyContent="flex-end" spacing={2} sx={{ mt: 1 }}>
                                <Grid item>
                                    <Button variant="outlined" sx={{ minWidth: 'unset', }} onClick={handleUpdateClick}>
                                        {isDisabled ? 'Update' : 'Save'}
                                    </Button>
                                </Grid>
                                <Grid item>
                                    <Button variant="outlined" color="error">Delete</Button>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Papper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Documents;
