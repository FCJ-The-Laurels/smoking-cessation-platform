import React, { useState } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import BadgeCard from './BadgeCard';
import BadgeDetailsModal from './BadgeDetailsModal';

/**
 * Badge Grid Component
 *
 * Displays badges in a responsive grid layout.
 * - Desktop: 4 columns
 * - Tablet: 3 columns
 * - Mobile: 2 columns
 *
 * Handles badge click to show details modal.
 *
 * @param {Object} props
 * @param {Array} props.badges - List of badges
 */
export function BadgeGrid({ badges }) {
  const [selectedBadge, setSelectedBadge] = useState(null);

  const handleBadgeClick = (badge) => {
    setSelectedBadge(badge);
  };

  const handleCloseModal = () => {
    setSelectedBadge(null);
  };

  if (!badges || badges.length === 0) {
    return (
      <Box className="text-center py-12">
        <Typography variant="body1" color="text.secondary">
          Chưa có huy hiệu nào
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <Grid container spacing={3}>
        {badges.map((badge) => (
          <Grid item xs={6} sm={4} md={3} key={badge.id}>
            <BadgeCard badge={badge} onClick={() => handleBadgeClick(badge)} />
          </Grid>
        ))}
      </Grid>

      {/* Badge Details Modal */}
      {selectedBadge && (
        <BadgeDetailsModal
          badge={selectedBadge}
          open={!!selectedBadge}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}

export default BadgeGrid;
