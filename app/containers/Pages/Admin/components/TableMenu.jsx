import React from 'react';
import PropTypes from 'prop-types';
import Divider from '@mui/material/Divider';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import EditIcon from '@mui/icons-material/Edit';
// import FileCopyIcon from '@mui/icons-material/FileCopy';
import DeleteIcon from '@mui/icons-material/Delete';
import useStyles from './comps-jss';

const TableMenu = (props) => {
    const { classes, cx } = useStyles();
    const { open, handleClose, onDeleteClick, onEditClick } = props;

    return (
        <Menu
            anchorEl={open?.event}
            open={Boolean(open)}
            onClose={handleClose}
            disableScrollLock
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
        >
            <MenuItem className={classes.menuItem} onClick={() => {
                handleClose();
                if (Boolean(onEditClick)) {
                    onEditClick(open?.row);
                }
            }}>
                <ListItemIcon>
                    <EditIcon />
                </ListItemIcon>
                Edit
            </MenuItem>
            {/* <MenuItem className={classes.menuItem} onClick={handleClose}>
                <ListItemIcon>
                    <FileCopyIcon />
                </ListItemIcon>
                Duplicate
            </MenuItem> */}
            <Divider />
            <MenuItem className={cx(classes.menuItem, classes.error)} onClick={() => {
                handleClose();
                if (Boolean(onDeleteClick)) {
                    onDeleteClick(open?.row);
                }
            }}>
                <ListItemIcon>
                    <DeleteIcon />
                </ListItemIcon>
                Delete
            </MenuItem>
        </Menu>
    )
}

TableMenu.propTypes = {
    open: PropTypes.object.isRequired,
    handleClose: PropTypes.func.isRequired,
    onDeleteClick: PropTypes.func,
    menuOptions: PropTypes.object
};

export default TableMenu