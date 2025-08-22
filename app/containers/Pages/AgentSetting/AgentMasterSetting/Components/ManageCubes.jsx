import React from 'react';
import { Helmet } from 'react-helmet';
import brand from 'enl-api/dummy/brand';
import { Stack, Typography, Button, Box } from '@mui/material';
import BookStack from '../../assets/BookStack.png';
import SaveIcon2 from '../../assets/SaveIcon2.png';
import AddIcon from '@mui/icons-material/Add';

const ManageCubes = () => {
    return (
        <div>
            <Helmet>
                <title>{brand.name} - Blank Page</title>
                <meta name="description" content={brand.desc} />
            </Helmet>

            <Box sx={{ width: '100%' }}>
                <Box sx={{ marginTop: "48px" }}>
                    <Typography variant="h6" fontWeight={600} color="#101828">
                        Manage Cubes
                    </Typography>
                </Box>
                <Stack
                    direction="row"
                    alignItems="center"
                    gap={5}
                    justifyContent="space-between"
                    sx={{ mt: 3 }}
                >
                    <Typography variant="h5" fontWeight={500} fontSize={15} color="#101828">
                        Cube Name
                    </Typography>

                    <Stack gap={2} direction="row" alignItems="center">
                        <Box>
                            <Button size="medium" variant="outlined" sx={{ color: '#344054', border: '1px solid #D0D5DD', borderRadius: '8px' }}>
                                <img src={BookStack} alt="Book stack" style={{ width: '20px', height: '20px', marginRight: '8px' }} />
                                Template Library
                            </Button>
                        </Box>
                        <Box>
                            <Button startIcon={<AddIcon />} size="medium" variant="outlined" sx={{ color: '#344054', border: '1px solid #D0D5DD', borderRadius: '8px' }}>
                                Add Cube
                            </Button>
                        </Box>
                        <Box>
                            <Button size="medium" variant="outlined" sx={{ color: '#344054', border: '1px solid #D0D5DD', borderRadius: '8px' }}>
                                <img src={SaveIcon2} alt="Save icon" style={{ width: '20px', height: '20px', marginRight: '8px' }} />
                                Save
                            </Button>
                        </Box>
                    </Stack>
                </Stack>
            </Box>
        </div>
    );
};

export default ManageCubes;
