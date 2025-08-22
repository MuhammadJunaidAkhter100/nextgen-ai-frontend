import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Stack, Grid, Typography, Button, Box, Paper } from '@mui/material';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import CheckIcon from '@mui/icons-material/Check';

const planData = [
    { name: "Intro", description: "For small businesses looking to get started", price: "29", features: ["1 Phone", "500 Credit Monthly", "Channel", "unlimited offers"] },
    { name: "Base", description: "For small businesses looking to get started", price: "59",  features: ["1 Phone", "500 Credit Monthly", "Channel", "unlimited offers"]},
    { name: "Popular", description: "For small businesses looking to get started", price: "99",  features: ["1 Phone", "500 Credit Monthly", "Channel", "unlimited offers"] },
    { name: "Premium", description: "For small businesses looking to get started", price: "199",  features: ["1 Phone", "500 Credit Monthly", "Channel", "unlimited offers"] },
];
const Pricing = () => {
    const [activeCard, setActiveCard] = useState(2);


    const handleCardClick = (index) => {
        setActiveCard(index);
    };

    return (
        <div>
            <Helmet>
                <title>{brand.name} - Pricing</title>
                <meta name="description" content={brand.desc} />
            </Helmet>

            <Box width="100%" display="flex" justifyContent="center" alignItems="center" flexDirection="column" gap={1}>
                <Stack spacing={1} alignItems="center" textAlign="center">
                    <Typography variant="h6" sx={{ fontSize: "32px" }} fontWeight={700}>
                        Get an attractive price here
                    </Typography>
                    <Typography sx={{ fontSize: "22px", color: "#667085", lineHeight: "38px" }} fontWeight={500}>
                        Find the perfect plan for your business with our wide range of options.
                    </Typography>
                </Stack>

                <Grid container spacing={1} sx={{ justifyContent: "center", alignItems: "center", mx: "auto", mt: 1.5 }}>
                    {planData.map((plan, index) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                        <Paper 
                                onClick={() => handleCardClick(index)}
                                sx={{
                                    maxWidth: "290px",
                                    height: "514px",
                                    boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)",
                                    borderRadius: '0px',
                                    p: 2.4,
                                    backgroundColor: activeCard === index ? "#DBEAFF" : "#FFFFFF",
                                    color: activeCard === index ? "#FFFFFF" : "#000000",
                                    borderLeft: activeCard === index ? "4px solid #3E81F4" : "#000000",
                                    cursor: "pointer",
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    '& .MuiListItemText-root': {
                                        color: activeCard === index ? "#3F51B5" : "#667085",
                                    }
                                }}
                                fullWidth
                            >
                                <Stack spacing={1} sx={{mt:1}}>
                                    <Typography variant="h5" sx={{ fontSize: "22px", color: activeCard === index ? "#3F51B5" : "#000000", }} fontWeight={500} >
                                        {plan.name}
                                    </Typography>
                                    <Typography variant='h6' sx={{ fontSize: "28px", color: "#000000" }} fontWeight={700}>
                                      ${plan.price}
                                    </Typography>
                                    
                                    <Typography sx={{ fontSize: "15px",color: activeCard === index ? "#3F51B5" : "#667085",}} fontWeight={400}  >
                                        {plan.description}
                                    </Typography>
                                </Stack>
                                <List sx={{ width: '100%', mt: 1, flexGrow: 1 }}>
                                    {plan.features.map((feature, idx) => (
                                        <ListItem key={idx} sx={{paddingLeft:"0px"}}>
                                            <CheckIcon sx={{ color: "#90EE90", mr:"8px" }} fontSize='large' />
                                            <ListItemText primary={feature} />
                                        </ListItem>
                                    ))}
                                </List>
                                <Button
                                    size="large"
                                    sx={{
                                     
                                        p: 2,
                                        border: "none",
                                        color: "#FFFFFF",
                                        borderRadius: "8px",
                                        margin: "0 auto",
                                        fontSize: "10px",
                                        backgroundColor:  activeCard === index ? "#3E81F4":"#000000",
                                        maxWidth:93,MaxHeight:"40px"
                                    }}
                                    fullWidth
                                    variant='contained'
                                >
                                    Choose Plan
                                </Button>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </div>
    );
};

export default Pricing;
