import React from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
  Skeleton,
  Alert,
} from '@mui/material';
import { SmokingRooms, Block } from '@mui/icons-material';

/**
 * Smoke History List Component
 *
 * Displays list of smoke/urge events
 *
 * @param {Object} props
 * @param {Array} props.events - List of smoke events
 * @param {boolean} props.isLoading - Loading state
 */
export function SmokeHistoryList({ events, isLoading }) {
  if (isLoading) {
    return (
      <Box>
        {[...Array(5)].map((_, index) => (
          <Skeleton
            key={index}
            variant="rectangular"
            height={80}
            sx={{ mb: 1, borderRadius: 1 }}
          />
        ))}
      </Box>
    );
  }

  if (!events || events.length === 0) {
    return (
      <Alert severity="info">
        Chưa có sự kiện nào được ghi nhận. Hãy tiếp tục duy trì!
      </Alert>
    );
  }

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getEventIcon = (eventType) => {
    return eventType === 'SMOKE' ? (
      <SmokingRooms sx={{ color: '#f44336' }} />
    ) : (
      <Block sx={{ color: '#4caf50' }} />
    );
  };

  const getEventLabel = (event) => {
    if (event.eventType === 'SMOKE') {
      return event.kind === 'RELAPSE' ? 'Tái phát' : 'Trượt chân';
    }
    return 'Kháng cự cơn thèm';
  };

  return (
    <List>
      {events.map((event) => (
        <ListItem
          key={event.eventId}
          sx={{
            mb: 1,
            borderRadius: 1,
            border: '1px solid',
            borderColor: event.eventType === 'SMOKE' ? '#ffcdd2' : '#c8e6c9',
            backgroundColor:
              event.eventType === 'SMOKE' ? '#ffebee' : '#f1f8e9',
          }}
        >
          <Box display="flex" alignItems="flex-start" gap={2} width="100%">
            {/* Icon */}
            {getEventIcon(event.eventType)}

            {/* Content */}
            <ListItemText
              primary={
                <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                  <Typography variant="subtitle1" className="font-semibold">
                    {getEventLabel(event)}
                  </Typography>
                  <Chip
                    label={event.eventType === 'SMOKE' ? 'SMOKE' : 'URGE'}
                    size="small"
                    color={event.eventType === 'SMOKE' ? 'error' : 'success'}
                  />
                </Box>
              }
              secondary={
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    {formatDate(event.timestamp)}
                  </Typography>
                  {event.trigger && (
                    <Typography variant="body2" color="text.secondary">
                      Nguyên nhân: {event.trigger}
                    </Typography>
                  )}
                  {event.eventType === 'SMOKE' && event.puffs > 0 && (
                    <Typography variant="body2" color="text.secondary">
                      Số điếu: {event.puffs}
                    </Typography>
                  )}
                  {event.notes && (
                    <Typography variant="body2" color="text.secondary" mt={0.5}>
                      Ghi chú: {event.notes}
                    </Typography>
                  )}
                </Box>
              }
            />
          </Box>
        </ListItem>
      ))}
    </List>
  );
}

export default SmokeHistoryList;
