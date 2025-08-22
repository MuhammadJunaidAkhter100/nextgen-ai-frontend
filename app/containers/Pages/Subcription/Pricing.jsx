import React, { useEffect, useState } from 'react';
import { Stack, Grid, Typography, Box, Paper, CircularProgress } from '@mui/material';
import List from '@mui/material/List';
import { useDispatch } from 'react-redux';
import { setSelectedTeamId } from '../../../redux/slices/teamIdSlice';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import CheckIcon from '@mui/icons-material/Check';
import { plansApis } from '../../../api/endpoints/plans-apis';
import axios from 'axios';
import LoadingButton from '@mui/lab/LoadingButton';

const Pricing = ({ handleModalClose, setTeam, selectedInactiveTeam }) => {
    const dispatch = useDispatch();
    const [activeCard, setActiveCard] = useState(null);
    const [plans, setPlans] = useState([]);
    const [plansLoading, setPlansLoading] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [buttonLoading, setButtonLoading] = useState(false);
    if (!selectedInactiveTeam) return;

    const teamID = selectedInactiveTeam?.id;

    const fetchPlans = async () => {
        setPlansLoading(true);
        try {
            const res = await plansApis.getMasterPlans();
            setPlans(res?.data?.items);
        } catch (err) {
            console.error('Master Plans:', { err });
        } finally {
            setPlansLoading(false);
        }
    }

    const assignPlanToTeam = async (plan_id) => {
        if (!plan_id) return
        try {
            const res = await plansApis.assignPlan(teamID, { master_plan_id: plan_id });
            console.info('Assign Plan:', res);
            dispatch(setSelectedTeamId(teamID));
            setTeam(selectedInactiveTeam?.name);
            handleModalClose();
        } catch (err) {
            console.error('Assign Plan:', { err });
        }
    }

    useEffect(() => {
        fetchPlans();
    }, []);

    const getHostedPage = async (plan) => {
        try {
            if (!plan?.id) throw new Error("Plan ID is required");

            const chargeBeeInstance = window?.Chargebee?.init({ site: process.env.REACT_APP_CHARGEBEE_SITE });
            if (!chargeBeeInstance) throw new Error("Chargebee instance initialization failed");

            const params = {
                plan_id: plan?.id,
                plan_type: "master",
                charge_type: "plan"
            };

            setButtonLoading(true);
            const token = localStorage.getItem('accessToken');
            const response = await axios.get(
                `${process.env.REACT_APP_FLASK_APP_URL}/api/team/${teamID}/chargebee/hosted_page`,
                {
                    params,
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = response.data;

            chargeBeeInstance.openCheckout({
                hostedPage: () => Promise.resolve(data),
                success: (hostedPageId) => {
                    assignPlanToTeam(plan?.id);
                    console.log("Hosted Page ID:", hostedPageId);
                },
                close: () => {
                    console.log("Checkout exited by user");
                },
                step: (step) => {
                    console.log("Checkout step:", step);
                },
            });
        } catch (error) {
            console.error("Checkout Error:", error.message || error);
        } finally {
            setButtonLoading(false);
        }
    };


    const handleCardClick = async (plan, index) => {
        setButtonLoading(plan?.id);
        setActiveCard(index);
        setSelectedPlan(plan);
        await getHostedPage(plan);
    };

    return (
        <Box width="100%" display="flex" justifyContent="center" alignItems="center" flexDirection="column" gap={1} sx={{
            paddingY: '32px',
        }}>
            <Stack spacing={1} alignItems="center" textAlign="center">
                <Typography variant="h6" sx={{ fontSize: "32px" }} fontWeight={700}>
                    Get an attractive price here
                </Typography>
                <Typography sx={{ fontSize: "22px", color: "#667085", lineHeight: "38px" }} fontWeight={500}>
                    Find the perfect plan for your business with our wide range of options.
                </Typography>
            </Stack>

            <Grid container spacing={1} sx={{ justifyContent: "center", alignItems: "center", mx: "auto", mt: 1.5, minHeight: 522 }}>
                {plansLoading ? (
                    <Grid item xs={12} container justifyContent="center" alignItems="center">
                        <CircularProgress />
                    </Grid>
                ) : (<>
                    {plans?.length ? plans?.map((plan, index) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                            <Paper
                                sx={{
                                    maxWidth: "290px",
                                    height: "514px",
                                    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
                                    borderRadius: '8px',
                                    p: 2.4,
                                    backgroundColor: "#FFFFFF",
                                    color: "#000000",
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                }}
                                fullWidth
                            >
                                <Stack spacing={1} sx={{ mt: 1 }}>
                                    <Typography variant="h5" sx={{ fontSize: "22px", color: "#000000", }} fontWeight={500}>
                                        {plan?.plan_name}
                                    </Typography>
                                    <Typography variant='h6' sx={{ fontSize: "28px", color: "#000000" }} fontWeight={700}>
                                        ${plan?.base_fee}
                                    </Typography>

                                    <Typography sx={{ fontSize: "15px", color: "#667085", }} fontWeight={400}>
                                        {plan?.description}
                                    </Typography>
                                </Stack>
                                <List sx={{ width: '100%', mt: 1, flexGrow: 1 }}>
                                    <ListItem sx={{ paddingLeft: "0px" }}>
                                        <CheckIcon sx={{ color: "#90EE90", mr: "8px" }} fontSize='large' />
                                        <ListItemText primary={`${plan?.credits_included} Credits`} />
                                    </ListItem>
                                    <ListItem sx={{ paddingLeft: "0px" }}>
                                        <CheckIcon sx={{ color: "#90EE90", mr: "8px" }} fontSize='large' />
                                        <ListItemText primary={`${plan?.agents_allowed} Agents`} />
                                    </ListItem>
                                    <ListItem sx={{ paddingLeft: "0px" }}>
                                        <CheckIcon sx={{ color: "#90EE90", mr: "8px" }} fontSize='large' />
                                        <ListItemText primary={`${plan?.phone_numbers_allowed} Phone numbers`} />
                                    </ListItem>
                                    {/* {plan?.features?.map((feature, idx) => (
                                            <ListItem key={idx} sx={{ paddingLeft: "0px" }}>
                                                <CheckIcon sx={{ color: "#90EE90", mr: "8px" }} fontSize='large' />
                                                <ListItemText primary={JSON.stringify(feature)} />
                                            </ListItem>
                                        ))} */}
                                </List>
                                <LoadingButton
                                    size="large"
                                    sx={{
                                        p: 2,
                                        border: "none",
                                        color: "#FFFFFF",
                                        borderRadius: "8px",
                                        backgroundColor: "#000000",
                                        pointerEvents: buttonLoading && 'none',
                                    }}
                                    fullWidth
                                    variant='contained'
                                    onClick={() => handleCardClick(plan, index)}
                                    loading={buttonLoading == plan?.id}
                                >
                                    Choose Plan
                                </LoadingButton>
                            </Paper>
                        </Grid>
                    )) : (
                        <Grid item xs={12} container justifyContent="center" alignItems="center">
                            <Typography variant='h5'>No plans available</Typography>
                        </Grid>
                    )}
                </>)}
            </Grid>
        </Box>
    );
};

export default Pricing;
