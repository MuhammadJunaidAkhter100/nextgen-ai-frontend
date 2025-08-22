import React, { useState } from 'react';
import { Grid, Typography, Box, Button, Stack } from '@mui/material';
import PhoneCallsIcon from '../../assets/Phonecalls.png';
import EmailingIcon from '../../assets/Emailngicon.png';
import SMSMessagesIcon from '../../assets/SMSMessages.png';
import SettingPng from '../../assets/SettingIcon.png';
import CommingSoonIcon from '../../assets/CommingSoonIcon.png';
import PhoneCalls from './PhoneCalls';
import SMSmailing from './SMSmailing';
import Emailing from './EmailConfigration';
import { Papper } from 'enl-components';

const Channels = ({ agentData, setPhoneCallsData, setSmsConfigurationData, setEmailConfigurationData }) => {
  const [activeChannel, setActiveChannel] = useState('')
  // const [phoneCallsData,setPhoneCallsData]=useState([])
  // const [smsConfigurationData,setSmsConfigurationData]=useState([])
  // const [emailConfigurationData,setEmailConfigurationData]=useState([])

  const cardContent = [
    {
      title: "Phone Calls",
      description: "Enable voice calls through your agent",
      icon: PhoneCallsIcon,
      channel: "phone_calls"
    },
    {
      title: "SMS Messaging",
      description: "Well-meaning and kindly.",
      icon: SMSMessagesIcon,
      channel: "sms_configuration"

    },
    {
      title: "Emailing",
      description: "Enable emailing through your agent",
      icon: EmailingIcon,
      channel: "email_configuration",

    }
  ];

  return (
    <>
      <Box width="100%">
        {
          activeChannel === "phone_calls" ?
            (
              <>
                <PhoneCalls
                  setPhoneCallsData={setPhoneCallsData}
                  agentData={agentData}
                  setActiveChannel={setActiveChannel} />
              </>
            )
            : activeChannel === "email_configuration" ?
              (
                <Emailing
                  setEmailConfigurationData={setEmailConfigurationData}
                  agentData={agentData}
                  setActiveChannel={setActiveChannel} />
              )
              : activeChannel === "sms_configuration" ?
                (
                  <SMSmailing
                    setSmsConfigurationData={setSmsConfigurationData}
                    agentData={agentData}
                    setActiveChannel={setActiveChannel} />
                )
                :
                (
                  <>
                    <Box sx={{ marginTop: "48px" }}>
                      <Typography variant="h6" fontWeight={600} color="#101828">
                        Channels
                      </Typography>
                    </Box>
                    <Box sx={{ marginTop: "48px" }}>
                      <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
                        {cardContent.map((content, index) => (
                          <Grid item xs={4} sm={4} md={4} key={index}>
                            <Papper sx={{ minHeight: 'unset !important', textAlign: "center" }}>
                              <Stack justifyContent="center" alignItems="center">
                                <img src={content.icon} alt={`${content.title} icon`} style={{ width: "48px", height: "48px" }} />
                                <Typography component="div" fontWeight={600} sx={{ fontSize: "16px", mt: 1 }}>
                                  {content.title}
                                </Typography>
                                <Typography sx={{ color: "#64748B", fontSize: "14px", lineHeight: "20px" }}>
                                  {content.description}
                                </Typography>
                              </Stack>
                              <Button
                                onClick={() => setActiveChannel(content.channel)}
                                size="small"
                                variant="outlined"
                                sx={{
                                  color: '#344054',
                                  border: '1px solid #D0D5DD',
                                  borderRadius: '8px',
                                  width: '90%',
                                  gap: 1,
                                  fontSize: "14px",
                                  mt: 2
                                }}
                              >
                                <img src={SettingPng} alt="setting icon" style={{ width: "16px", height: "16px" }} />
                                Configure
                              </Button>
                              {/* </Box> */}
                            </Papper>

                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                    <Box sx={{ marginTop: "48px" }}>
                      <Grid container justifyContent="center">
                        <Grid item xs={12} sm={8} md={8}>
                          <Papper sx={{ minHeight: 'unset !important', textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Stack justifyContent="center" alignItems="center">
                              <img src={CommingSoonIcon} alt="Coming soon" style={{ width: "63px", height: "63px" }} />
                              <Typography fontWeight={400} sx={{ fontSize: "26px", mt: 2 }}>
                                Coming Soon!
                              </Typography>
                            </Stack>
                          </Papper>
                        </Grid>
                      </Grid>
                    </Box>
                  </>
                )
        }
      </Box>
    </>
  );
};

export default Channels;
