import React, { useEffect, useState } from 'react'
import { Typography, Card, Button } from '@mui/material';
import { alpha } from '@mui/material/styles';
import AddIcon from '@mui/icons-material/Add';
import Diamond from '../assets/Diamond.png';
import TrashIcon from '../assets/TrashIcon.png';
import PencilIcon from '../assets/PencilIcon.png';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { useNavigate } from 'react-router-dom';
import { KnowledgeBaseApi } from '../../../../api/endpoints/knowledge-base';
import { useSelector } from 'react-redux';
import { slicedSelectedTeamId } from '../../../../redux/slices/teamIdSlice';

const KnowledgeBase = () => {
    const navigate = useNavigate();
    const teamId = useSelector(slicedSelectedTeamId);
    const [loading, setLoading] = useState(false);
    const [knowledgeBaseData, setKnowledgeBaseData] = useState("");

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await KnowledgeBaseApi.getKnowledgeBaseData(teamId);
            setKnowledgeBaseData(response?.data);
        } catch (error) {
            console.error('Error fetching knowledge base data:', error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (teamId) {
            console.log(teamId,"teamId")
            fetchData();
        }
        console.log('called')
    }, [teamId]);

    const knowledgeBaseDatas = [
        { name: "Assistance's Knowledge Base", references: 200, webpages: 20, documents: 50 },
        { name: "Sample Knowledge Base", references: 200, webpages: 20, documents: 50 },
    ]

    return (
        <div>
            <Card sx={{ border: '1px solid #D7D7D7', padding: '22px', height: "306px", backgroundColor: "#304FFE" }}>
                <div style={{ padding: "32px", display: "flex", justifyContent: "space-between" }}>
                    <div style={{ maxWidth: "470px", display: "flex", flexDirection: "column", gap: "32px" }}>
                        <div>
                            <Typography
                                sx={{ marginTop: '20px' }}
                                variant="h1"
                                fontSize={40}
                                fontWeight={200}
                                color="#FFFFFF"
                            >
                                Knowledge Bases
                            </Typography>
                            <Typography
                                sx={{ marginTop: '10px', lineHeight: "28px" }}
                                color={alpha('#FFFFFF', 0.87)}
                                fontWeight={200}
                                fontSize={20}
                            >
                                A centralized place to create and edit your knowledge bases
                            </Typography>
                        </div>

                        <div>
                            <Button
                                onClick={() => navigate(`/app/agents/add_knowledge_base/${teamId}`)}
                                startIcon={<AddIcon />}
                                sx={{
                                    backgroundColor: "#FFFFFF",
                                    color: "#304FFE",
                                    width: "177px",
                                    fontSize: 14,
                                    borderColor: "#FFFFFF",
                                    "&:hover": {
                                        backgroundColor: "#FFFFFF",
                                        color: "#304FFE",
                                    },
                                }}
                                variant="outlined"
                            >
                                Knowledge Base
                            </Button>
                        </div>
                    </div>
                    <img src={Diamond} style={{ height: "173px", width: '185px' }} />
                </div>
            </Card>
            <div style={{ marginTop: "32px" }}>
                <Typography variant='h5' sx={{ color: "#344054", fontWeight: "500", fontSize: "14px" }}>
                    Current Knowledge Bases
                </Typography>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ color: "#667085", fontWeight: "300", fontSize: "12px" }}>Name</TableCell>
                            <TableCell align="center" sx={{ color: "#667085", fontWeight: "300", fontSize: "12px" }}>References</TableCell>
                            <TableCell align="center" sx={{ color: "#667085", fontWeight: "300", fontSize: "12px" }}>WebPages</TableCell>
                            <TableCell align="center" sx={{ color: "#667085", fontWeight: "300", fontSize: "12px" }}>Documents</TableCell>
                            <TableCell align="center"></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {knowledgeBaseDatas?.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell>{item.name}</TableCell>
                                <TableCell align="center" sx={{ color: "#667085", fontWeight: "300", fontSize: "14px" }}>{item.references}</TableCell>
                                <TableCell align="center" sx={{ color: "#667085", fontWeight: "300", fontSize: "14px" }}>{item.webpages}</TableCell>
                                <TableCell align="center" sx={{ color: "#667085", fontWeight: "300", fontSize: "14px" }}>{item.documents}</TableCell>
                                <TableCell align="center">
                                    <img src={TrashIcon} style={{ marginRight: "20px", cursor: "pointer", height: "20px", width: "20px" }} />
                                    <img src={PencilIcon} style={{ cursor: "pointer", height: "16px", width: "16px" }} />

                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

export default KnowledgeBase