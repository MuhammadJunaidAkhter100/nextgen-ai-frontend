import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Stack, Button, Typography } from '@mui/material';
import { IconButton, Switch } from '@mui/material';
import {
    ArrowBackIosNew,
    Edit,
    Refresh,
} from '@mui/icons-material';
import Tab from '@mui/material/Tab';
import TabList from '@mui/lab/TabList';
import useStyles from './header-jss';
import { Link } from 'react-router-dom';

const Header = (props) => {
    const { handleTabChange, handleSave, flowName, setFlowName } = props;
    const [saveMessage, setSaveMessage] = useState('Save');
    const { classes } = useStyles();
    const [isEditing, setIsEditing] = useState(false);

    const handleSaveAction = () => {
        setSaveMessage("Saved");
        setTimeout(() => {
            setSaveMessage("Save");
        }, 3000);
        handleSave(flowName);
    }

    const handleNameClick = () => {
        setIsEditing(true);
    }

    const handleNameChange = (event) => {
        setFlowName(event.target.value);
    }

    const handleNameBlur = () => {
        setIsEditing(false);
    }

    const handleTestWorkflow = async () => {
        try {
            const token = localStorage.getItem('accessToken'); // Retrieve the token
            const response = await fetch(`${process.env.REACT_APP_FLASK_APP_URL}/make_call`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    Authorization: `Bearer ${token}`, // Add the Authorization header with token
                },
                body: 'to=+15178169716'
            });
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            console.log('Test workflow call initiated');
        } catch (error) {
            console.error('Error initiating test workflow call:', error);
        }
    };

    return (
        <Stack>
            <Stack
                direction={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
                gap={2} sx={{ px: 4, py: 2, borderBottom: 1, borderColor: 'divider' }}
            >
                <Button
                    sx={{ color: 'text.primary' }}
                    startIcon={<ArrowBackIosNew fontSize='small' />}
                >
                    <Typography component={Link} to={'/app/pages/agent'} className='icon-text'>
                        Back to Cubes
                    </Typography>
                </Button>
                <Stack direction={'row'} alignItems={'center'} gap={1}>
                    {isEditing ? (
                        <input
                            type="text"
                            value={flowName}
                            onChange={handleNameChange}
                            onBlur={handleNameBlur}
                            autoFocus
                        />
                    ) : (
                        <Typography sx={{ fontSize: 20, fontWeight: 600 }} onClick={handleNameClick}>
                            {flowName}
                        </Typography>
                    )}
                    <IconButton sx={{ color: 'text.primary' }}>
                        <Edit />
                    </IconButton>
                </Stack>
                <Stack direction={'row'} alignItems={'center'} gap={1}>
                    <IconButton sx={{ color: 'text.primary' }}>
                        <Refresh />
                    </IconButton>
                    <Button
                        variant='outlined'
                        onClick={() => handleSaveAction()}
                    >
                        { saveMessage }
                    </Button>
                </Stack>
            </Stack>
            {/* Sub header */}
            <Stack
                direction={'row'}
                alignItems={'center'}
                gap={2}
                sx={{ px: 4, py: 0, borderBottom: 1, borderColor: 'divider' }}
            >
                <Stack direction={'row'} alignItems={'center'} flexGrow={1} justifyContent={'center'} gap={2}>
                    <TabList onChange={handleTabChange} className={classes.tabList}>
                        <Tab label="Builder" value="builder" />
                        <Tab label="Settings" value="settings" />
                        <Tab label="Enrollment History" value="enrollment_history" />
                        <Tab label="Execution logs" value="execution_logs" />
                    </TabList>
                </Stack>
                <Stack direction={'row'} alignItems={'center'} gap={2}>
                    <Button
                        sx={{
                            backgroundColor: 'primary.light',
                            px: 3,
                            textTransform: 'uppercase',
                        }}
                        onClick={() => handleTestWorkflow()}
                    >
                        Test workflow
                    </Button>
                    <Stack direction="row" alignItems="center">
                        <Typography>Draft</Typography>
                        <Switch color="primary" />
                        <Typography>Publish</Typography>
                    </Stack>
                </Stack>
            </Stack>
        </Stack>
    )
}

Header.propTypes = {
    handleTabChange: PropTypes.func.isRequired,
    handleSave: PropTypes.func.isRequired,
    flowName: PropTypes.string.isRequired,
    setFlowName: PropTypes.func.isRequired
}

export default Header
