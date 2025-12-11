import React, { useState } from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Avatar,
  IconButton,
  Tooltip,
  Typography,
  CircularProgress,
  Alert,
  TablePagination,
} from '@mui/material';
import {
  Search,
  Visibility,
  Edit,
} from '@mui/icons-material';
import { useAllUsers } from '../../hooks/admin/useAllUsers';
import { ROLE_OPTIONS, STATUS_OPTIONS } from '../../mocks/adminMockData';

const roleColors = {
  CUSTOMER: 'default',
  COACH: 'primary',
  ADMIN: 'error',
};

const statusColors = {
  ACTIVE: 'success',
  INACTIVE: 'default',
  SUSPENDED: 'error',
};

/**
 * UserList - Table view of all users with filters
 *
 * @param {Object} props
 * @param {Function} props.onViewUser - Callback to view user details
 * @param {Function} props.onEditRole - Callback to edit user role
 */
function UserList({ onViewUser, onEditRole }) {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const { data, isLoading, error } = useAllUsers({
    search,
    role: roleFilter,
    status: statusFilter,
  });

  const users = data?.users || [];
  const stats = data?.stats || {};

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedUsers = users.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box>
      {/* Stats summary */}
      <Box display="flex" gap={1} mb={3} flexWrap="wrap">
        <Chip label={`Tổng: ${stats.total || 0}`} variant="outlined" />
        <Chip label={`Người dùng: ${stats.customers || 0}`} color="default" variant="outlined" />
        <Chip label={`Coach: ${stats.coaches || 0}`} color="primary" variant="outlined" />
        <Chip label={`Admin: ${stats.admins || 0}`} color="error" variant="outlined" />
        <Chip label={`Hoạt động: ${stats.active || 0}`} color="success" variant="outlined" />
      </Box>

      {/* Filters */}
      <Box display="flex" gap={2} mb={3} flexWrap="wrap">
        <TextField
          placeholder="Tìm kiếm theo tên hoặc email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          sx={{ minWidth: 280 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />

        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel>Vai trò</InputLabel>
          <Select
            value={roleFilter}
            label="Vai trò"
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <MenuItem value="">Tất cả</MenuItem>
            {ROLE_OPTIONS.map(opt => (
              <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel>Trạng thái</InputLabel>
          <Select
            value={statusFilter}
            label="Trạng thái"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="">Tất cả</MenuItem>
            {STATUS_OPTIONS.map(opt => (
              <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Loading */}
      {isLoading && (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      )}

      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Không thể tải danh sách người dùng
        </Alert>
      )}

      {/* Table */}
      {!isLoading && !error && (
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: 'grey.50' }}>
                <TableCell>Nguoi dung</TableCell>
                <TableCell>Vai tro</TableCell>
                <TableCell>Trang thai</TableCell>
                <TableCell align="right">Thao tac</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">
                      Khong tim thay nguoi dung
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedUsers.map((user) => (
                  <TableRow
                    key={user.sub || user.id}
                    hover
                    sx={{ '&:last-child td': { border: 0 } }}
                  >
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1.5}>
                        <Avatar sx={{ width: 36, height: 36 }}>
                          {user.fullName?.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight="500">
                            {user.fullName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {user.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={ROLE_OPTIONS.find(r => r.value === user.role)?.label || user.role}
                        color={roleColors[user.role]}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={STATUS_OPTIONS.find(s => s.value === user.status)?.label || user.status}
                        color={statusColors[user.status]}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Box display="flex" justifyContent="flex-end" gap={0.5}>
                        <Tooltip title="Xem chi tiet">
                          <IconButton
                            size="small"
                            onClick={() => onViewUser?.(user)}
                          >
                            <Visibility fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Doi vai tro">
                          <IconButton
                            size="small"
                            color="secondary"
                            onClick={() => onEditRole?.(user)}
                          >
                            <Edit fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          <TablePagination
            component="div"
            count={users.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[5, 10, 25]}
            labelRowsPerPage="Số dòng:"
          />
        </TableContainer>
      )}
    </Box>
  );
}

export default UserList;
