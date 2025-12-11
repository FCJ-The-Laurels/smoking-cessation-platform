import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Box,
  Container,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  CircularProgress,
  Alert,
  Button,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  Receipt as ReceiptIcon,
  CheckCircle as SuccessIcon,
  Cancel as FailedIcon,
  HourglassEmpty as PendingIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import paymentService from '../service/payment.service';
import { formatPrice } from '../constants/subscriptionTiers';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

/**
 * Payment History Page
 * Displays user's payment transaction history
 */
const PaymentHistoryPage = () => {
  const navigate = useNavigate();

  // Fetch payment history
  const {
    data: payments,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['paymentHistory'],
    queryFn: () => paymentService.getPaymentHistory(),
  });

  const handleGoBack = () => {
    navigate(-1);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'success':
      case 'completed':
        return 'success';
      case 'failed':
      case 'cancelled':
        return 'error';
      case 'pending':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'success':
      case 'completed':
        return <SuccessIcon fontSize="small" />;
      case 'failed':
      case 'cancelled':
        return <FailedIcon fontSize="small" />;
      case 'pending':
        return <PendingIcon fontSize="small" />;
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      return format(new Date(dateString), 'dd/MM/yyyy HH:mm', { locale: vi });
    } catch {
      return dateString;
    }
  };

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <IconButton onClick={handleGoBack}>
          <BackIcon />
        </IconButton>
        <Typography variant="h4" component="h1">
          Lịch sử thanh toán
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        <IconButton onClick={refetch} disabled={isLoading}>
          <RefreshIcon />
        </IconButton>
      </Box>

      {/* Error State */}
      {isError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Không thể tải lịch sử thanh toán: {error?.message || 'Lỗi không xác định'}
        </Alert>
      )}

      {/* Empty State */}
      {!isLoading && !isError && (!payments || payments.length === 0) && (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <ReceiptIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Chưa có giao dịch nào
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Lịch sử thanh toán của bạn sẽ hiển thị ở đây.
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate('/dashboard')}
              sx={{ mt: 2 }}
            >
              Về trang chủ
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Payment History Table */}
      {!isLoading && !isError && payments && payments.length > 0 && (
        <Paper elevation={2}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Mã giao dịch</TableCell>
                  <TableCell>Ngày giao dịch</TableCell>
                  <TableCell>Gói đăng ký</TableCell>
                  <TableCell align="right">Số tiền</TableCell>
                  <TableCell align="center">Trạng thái</TableCell>
                  <TableCell>Phương thức</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow
                    key={payment.id || payment.transactionId}
                    hover
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  >
                    <TableCell>
                      <Typography variant="body2" fontFamily="monospace">
                        {payment.orderId || payment.transactionId || '-'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {formatDate(payment.createdAt || payment.transactionDate)}
                    </TableCell>
                    <TableCell>
                      {payment.subscriptionType || payment.orderInfo || '-'}
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" fontWeight="medium">
                        {formatPrice(payment.amount || 0)}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        icon={getStatusIcon(payment.status)}
                        label={payment.status || 'Unknown'}
                        color={getStatusColor(payment.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {payment.paymentMethod || payment.payType || 'MoMo'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Divider />

          {/* Summary */}
          <Box sx={{ p: 3, bgcolor: 'grey.50' }}>
            <Typography variant="body2" color="text.secondary">
              Tổng số giao dịch: <strong>{payments.length}</strong>
            </Typography>
          </Box>
        </Paper>
      )}
    </Container>
  );
};

export default PaymentHistoryPage;
