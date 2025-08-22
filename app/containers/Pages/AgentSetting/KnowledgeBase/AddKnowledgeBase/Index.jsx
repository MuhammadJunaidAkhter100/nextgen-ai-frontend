/* eslint-disable no-confusing-arrow, no-promise-executor-return, no-shadow, consistent-return, operator-linebreak, object-curly-newline, no-tabs, indent */

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Stack, Typography, Button, Box, ButtonGroup } from '@mui/material';
import SaveIcon from '../../assets/saveIcon.png';
import Configuration from './Components/Configuration';
import TestRefrences from './Components/TestRefrences';
import WebPages from './Components/WebPages';
import Documents from './Components/Documents';
import ConfigurationIcon2 from '../../assets/ConfigurationIcon2.png';
import ConfiugrationLight from '../../assets/ConfiugrationLight.png';
import DocsSearchIcon from '../../assets/DocsSearchIcon.png';
import filesearchLight from '../../assets/filesearchLight.png';
import DocsFolderLight from '../../assets/DocsFolderLight.png';
import LanguageIcon from '@mui/icons-material/Language';
import DocsFolderIcon from '../../assets/DocsFolderIcon.png';
import { CopyIcon } from '@radix-ui/react-icons';
import { useParams } from 'react-router-dom';
import { KnowledgeBaseApi } from '../../../../../api/endpoints/knowledge-base';

import Avatar from '@mui/material/Avatar';
const Index = () => {
    const { teamId } = useParams();
    const [selected, setSelected] = useState("Configurations");
    const [configurationsPayload, setConfigurationsPayload] = useState([]);
    const [textReffrences, setTextReffrences] = useState([]);
    const [webPagesPayload, setWebPages] = useState([]);
    const [knowledgeBaseData, setKnowledgeBaseData] = useState({
        team_id: teamId,
        name: "test knowledge base",
        description: "test knowledge description"
    });


    const submitKnowledgeBaseData = async () => {
        console.log(textReffrences, "textReffrences");
        try {
            const payload = {
                team_id: 134,
                name: "test knowledge base",
                description: "test knowledge desc",
                document_name:"document_name",
                text_references: [
                    {
                        question: "text reference",
                        answer: "how are you"
                    }
                ],
                web_links: [
                    {
                        url: "https://hyperx.pk/",
                        notes: "this is notes",
                        name: "test url"
                    }
                ]
            };
    
            await KnowledgeBaseApi.postKnowledgeBaseConfiguration(payload);
            console.log("Configuration submitted successfully.");
        } catch (error) {
            console.error("Error submitting configuration:", error);
        }
    };
    

    const buttonLabels = [
        {
            label: "Configurations",
            icon: <img src={ConfigurationIcon2} alt="Configuration Icon" style={{ width: 20, height: 20, marginRight: 8 }} />,
            selectedIcon: <img src={ConfiugrationLight} alt="Configuration Icon Light" style={{ width: 20, height: 20, marginRight: 8 }} />
        },
        {
            label: "Text References",
            icon: <img src={DocsSearchIcon} alt="Documents Icon" style={{ width: 20, height: 20, marginRight: 8 }} />,
            selectedIcon: <img src={filesearchLight} alt="Text References Icon Light" style={{ width: 20, height: 20, marginRight: 8 }} />
        },
        {
            label: "Web Pages",
            icon: <LanguageIcon style={{ marginRight: 8 }} />,
            selectedIcon: <LanguageIcon style={{ marginRight: 8 }} />,
        },
        {
            label: "Documents",
            icon: <img src={DocsFolderLight} alt="Documents Icon" style={{ width: 20, height: 20, marginRight: 8 }} />,
            selectedIcon: <img src={DocsFolderIcon} alt="Documents Icon Light" style={{ width: 20, height: 20, marginRight: 8 }} />
        }
    ];


    const handleButtonClick = (label) => {
        setSelected(label);
    };

    useEffect(() => {
        if (teamId) {
            console.log(teamId)
        }
    })
    return (
        <div>
            <Helmet>
                <title>{brand.name} - Blank Page</title>
                <meta name="description" content={brand.desc} />
            </Helmet>
            <Box sx={{ width: '100%' }}>
                <Stack direction={{ xs: "column", sm: "row" }} alignItems="center" gap={5} justifyContent="space-between" sx={{ p: 3 }}>
                    <Typography variant="h5" fontWeight={600} fontSize={20}>
                        New Knowledge Base
                    </Typography>

                    <Stack gap={2} direction="row" alignItems="center">
                        <Button size="small" color="error" sx={{ borderRadius: '8px' }}>
                            Cancel
                        </Button>
                        <Button size="small" variant="contained" sx={{ backgroundColor: "#2196F3", color: "#FFFFFF" }}
                            onClick={submitKnowledgeBaseData}
                        >
                            <img src={SaveIcon} alt="Save Icon" style={{ width: "20px", height: "20px", marginRight: "4px" }} /> Save
                        </Button>
                    </Stack>
                </Stack>

                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ p: 3, width: "100%" }}
                >
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: "100%" }}>
                        <Box sx={{ width: "100%", display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: 'center' }}>
                            {buttonLabels.map(({ label, icon, selectedIcon }, index) => (
                                <React.Fragment key={label}>
                                    <Box sx={{ flex: 1, mb: { xs: 2, sm: 0 } }}>
                                        <Button
                                            onClick={() => handleButtonClick(label)}
                                            size="large"
                                            fullWidth
                                            sx={{
                                                backgroundColor: selected === label ? "info.main" : "#E1E6FE",
                                                color: selected === label ? "#FFFFFF" : "grey",
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: "8px",
                                                padding: "8px 16px",
                                                borderRadius: "4px",
                                            }}
                                            variant={selected === label ? "contained" : "text"}
                                        >
                                            {selected === label ? selectedIcon : icon}


                                            {label}
                                            <Avatar sx={{
                                                width: 24,
                                                height: 24,
                                                fontSize: 12,
                                                backgroundColor: selected === label ? "#FFFFFF" : "#848484",
                                                color: selected === label ? "#2196F3" : "#FFFFFF",
                                            }}>
                                                1
                                            </Avatar>
                                        </Button>
                                    </Box>
                                    {index < buttonLabels.length - 1 && (
                                        <Box
                                            sx={{
                                                width: { xs: '100%', sm: '1px' },
                                                height: { xs: '1px', sm: '40px' },
                                                backgroundColor: '#D0D5DD',
                                                margin: { xs: '8px 0', sm: '0 16px' }
                                            }}
                                        />
                                    )}
                                </React.Fragment>
                            ))}
                        </Box>
                    </Box>
                </Stack>
                <Box sx={{ p: 3 }}>
                    {selected === "Configurations" && <Configuration teamId={teamId} setConfigurationsPayload={setConfigurationsPayload} />}
                    {selected === "Text References" && <TestRefrences teamId={teamId} setTextReffrences={setTextReffrences} submitKnowledgeBaseData={submitKnowledgeBaseData } />}
                    {selected === "Web Pages" && <WebPages teamId={teamId} setWebPages={setWebPages} />}
                    {selected === "Documents" && <Documents teamId={teamId} />}
                </Box>
            </Box>
        </div>
    );
};

export default Index;
