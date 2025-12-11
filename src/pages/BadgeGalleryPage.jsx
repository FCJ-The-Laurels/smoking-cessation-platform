import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Skeleton,
  Alert,
} from '@mui/material';
import { EmojiEvents } from '@mui/icons-material';
import Layout from '../components/layout/Layout';
import BadgeGrid from '../components/badges/BadgeGrid';
import useAllBadges from '../hooks/badges/useAllBadges';

/**
 * Badge Gallery Page
 *
 * Displays all badges (earned + locked) with filtering:
 * - All badges
 * - Earned only
 * - Locked only
 *
 * Route: /badges
 * Protected: Yes (customer role)
 */
function BadgeGalleryPage() {
  const [activeTab, setActiveTab] = useState(0); // 0: All, 1: Earned, 2: Locked
  const { data: allBadges, isLoading, isError } = useAllBadges();

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Filter badges based on active tab
  const getFilteredBadges = () => {
    if (!allBadges) return [];

    switch (activeTab) {
      case 1: // Earned
        return allBadges.filter((badge) => !badge.isLocked);
      case 2: // Locked
        return allBadges.filter((badge) => badge.isLocked);
      default: // All
        return allBadges;
    }
  };

  const filteredBadges = getFilteredBadges();
  const earnedCount = allBadges?.filter((b) => !b.isLocked).length || 0;
  const totalCount = allBadges?.length || 0;

  return (
    <Layout>
      <Box className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
        <Container maxWidth="xl" className="py-8">
          {/* Header */}
          <Box className="flex items-center gap-3 mb-6">
            <EmojiEvents className="text-yellow-600" style={{ fontSize: 48 }} />
            <Box>
              <Typography variant="h4" className="font-bold">
                Huy hiệu của bạn
              </Typography>
              {!isLoading && (
                <Typography variant="body1" color="text.secondary">
                  Đã đạt được {earnedCount}/{totalCount} huy hiệu
                </Typography>
              )}
            </Box>
          </Box>

          {/* Error State */}
          {isError && (
            <Alert severity="error" className="mb-4">
              Không thể tải huy hiệu. Vui lòng thử lại sau.
            </Alert>
          )}

          {/* Filter Tabs */}
          <Box className="mb-6">
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              indicatorColor="primary"
              textColor="primary"
            >
              <Tab
                label={`Tất cả (${totalCount})`}
                disabled={isLoading}
              />
              <Tab
                label={`Đã nhận (${earnedCount})`}
                disabled={isLoading}
              />
              <Tab
                label={`Chưa mở khóa (${totalCount - earnedCount})`}
                disabled={isLoading}
              />
            </Tabs>
          </Box>

          {/* Loading State */}
          {isLoading ? (
            <Box className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, index) => (
                <Skeleton
                  key={index}
                  variant="rectangular"
                  height={200}
                  className="rounded"
                />
              ))}
            </Box>
          ) : (
            /* Badge Grid */
            <BadgeGrid badges={filteredBadges} />
          )}
        </Container>
      </Box>
    </Layout>
  );
}

export default BadgeGalleryPage;
