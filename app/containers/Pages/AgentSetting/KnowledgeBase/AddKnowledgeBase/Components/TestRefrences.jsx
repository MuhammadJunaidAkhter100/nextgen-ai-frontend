/* eslint-disable no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return, operator-linebreak, object-curly-newline, no-tabs, indent */

import React, { useState } from 'react';
import { Grid, Typography, Button, Box, TextField, TextareaAutosize } from '@mui/material';
import { Papper } from 'enl-components';
import CustomTextField from '../../../../../../components/DisableTextField/CustomDisableTextField';

const TestReferences = ({teamId, setTextReffrences }) => {
  const [textValue, setTextValue] = useState("Initial value for component one");
  const [isDisabled, setIsDisabled] = useState(true);
  const [localReferences, setLocalReferences] = useState([{ question: '', answer: '' }]);

  const addNewReference = () => {
    setLocalReferences((prev) => [...prev, { question: '', answer: '' }]);
  };

  const handleUpdateClick = () => {
    setIsDisabled(prev => !prev);
  };

  const submitTextReferencesData = () => {
    console.log(localReferences,"localReferences")
    setTextReffrences(localReferences);
  };

  return (
    <div>
      <Box sx={{ width: '100%' }}>
        <Typography variant="h5" fontWeight={500} fontSize={20}>
          Test References
        </Typography>
        <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }} style={{ marginTop: "15px" }}>
          <Grid item xs={12} md={5} sm={5}>
            <Typography variant="subtitle2" fontWeight={600} color="#344054">
              Edit Text References
            </Typography>
            <Typography variant="body2" color="#667085" sx={{ lineHeight: "24px" }}>
              References are the primary knowledge source used by your agent to answer questions. They are FAQs about your business. You can add references for things like your business hours, your product or service information, or anything else you want your agent to be able to answer questions about.
            </Typography>
          </Grid>
          <Grid item xs={12} md={7} sm={7}>
            <Grid container rowSpacing={1}>
              {localReferences.map((item, index) => (
                <Grid item xs={12} key={index}>
                  <Papper sx={{ minHeight: 'unset !important' }}>
                    <Typography variant="body1" fontWeight={500} gutterBottom>
                      Question <span style={{ color: 'red' }}>*</span>
                    </Typography>
                    <TextField
                      fullWidth
                      value={item.question}
                      onChange={(e) => {
                        const updatedReferences = [...localReferences];
                        updatedReferences[index].question = e.target.value;
                        setLocalReferences(updatedReferences);
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': { borderRadius: '8px' },
                      }}
                    />
                    <Typography variant="body1" fontWeight={500} sx={{ mt: 1 }}>
                      Answer
                    </Typography>
                    <TextareaAutosize
                      minRows={4}
                      value={item.answer}
                      onChange={(e) => {
                        const updatedReferences = [...localReferences];
                        updatedReferences[index].answer = e.target.value;
                        setLocalReferences(updatedReferences);
                      }}
                      placeholder="You are a cheerful helpful assistant"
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
                    <Grid item xs={12} container justifyContent="flex-end" spacing={2} sx={{ mt: 2 }}>
                      {index <= 4 && (
                      <Grid item>
                      <Button variant="outlined" color="info" onClick={addNewReference}>
                            Add New Test Reference
                          </Button>
                        </Grid>
                      )}
                      <Grid item>
                        <Button variant="outlined" color='info' onClick={submitTextReferencesData}>
                          Submit
                        </Button>
                      </Grid>
                    </Grid>
                  </Papper>
                  <Papper sx={{ minHeight: 'unset !important', mt: 2 }}>
                    <Typography variant="body1" fontWeight={500} sx={{ mt: 1 }}>
                      Question
                    </Typography>
                    <CustomTextField
                      defaultValue={"Initial value for component one"}
                      disabled={isDisabled}
                      onUpdate={setTextValue}
                      placeholder="Notes for Component One"
                    />
                    <Typography variant="body1" fontWeight={500} sx={{ mt: 1 }}>
                      Answer
                    </Typography>
                    <CustomTextField
                      defaultValue={"References are the primary knowledge source used by your agent to answer questions. They are FAQs about your business. You can add references for things like your business hours, your product or service information, or anything else you want your agent to be able to answer questions about."}
                      disabled={isDisabled}
                      onUpdate={setTextValue}
                      placeholder="Notes for Component One"
                    />
                    <Grid item xs={12} container justifyContent="flex-end" spacing={2} sx={{ mt: 2 }}>
                      <Grid item>
                        <Button variant="outlined" sx={{ minWidth: 'unset' }} onClick={handleUpdateClick}>
                          {isDisabled ? 'Update' : 'Save'}
                        </Button>
                      </Grid>
                      <Grid item>
                        <Button variant="outlined" color="error">Delete</Button>
                      </Grid>
                    </Grid>
                  </Papper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};

export default TestReferences;
