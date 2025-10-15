import { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Typography,
  Divider,
  Alert,
} from '@mui/material';
import CookieIcon from '@mui/icons-material/Cookie';
import SettingsIcon from '@mui/icons-material/Settings';
import { getCookieConsent, updateCookieConsent } from '../../utils/cookieConsent';

/**
 * Cookie Settings Component
 * Trang cài đặt để user có thể thay đổi cookie preferences sau này
 */
const CookieSettings = () => {
  const [preferences, setPreferences] = useState({
    necessary: true,
    functional: true,
    analytics: false,
    marketing: false,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load current preferences
    const consent = getCookieConsent();
    if (consent) {
      setPreferences({
        necessary: consent.necessary ?? true,
        functional: consent.functional ?? true,
        analytics: consent.analytics ?? false,
        marketing: consent.marketing ?? false,
      });
    }
  }, []);

  const handleChange = (category) => (event) => {
    if (category === 'necessary') return; // Không cho tắt necessary
    
    setPreferences({
      ...preferences,
      [category]: event.target.checked,
    });
    setSaved(false);
  };

  const handleSave = () => {
    updateCookieConsent(preferences);
    setSaved(true);
    
    // Hide success message after 3 seconds
    setTimeout(() => setSaved(false), 3000);
    
    // Reload page để apply changes
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
    };
    setPreferences(allAccepted);
  };

  const handleRejectAll = () => {
    const onlyNecessary = {
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
    };
    setPreferences(onlyNecessary);
  };

  return (
    <Box maxWidth="800px" mx="auto" p={3}>
      <Box display="flex" alignItems="center" gap={2} mb={3}>
        <SettingsIcon fontSize="large" color="primary" />
        <Typography variant="h4">Cài đặt Cookie</Typography>
      </Box>

      <Typography variant="body1" color="text.secondary" paragraph>
        Quản lý các loại cookie mà bạn muốn cho phép trên website này. 
        Một số cookies là cần thiết cho hoạt động cơ bản và không thể tắt.
      </Typography>

      {saved && (
        <Alert severity="success" sx={{ mb: 3 }}>
          ✅ Cài đặt đã được lưu! Trang sẽ tự động tải lại...
        </Alert>
      )}

      <Card>
        <CardContent>
          <FormGroup>
            {/* Necessary Cookies */}
            <Box mb={3}>
              <FormControlLabel
                control={
                  <Checkbox 
                    checked={preferences.necessary} 
                    disabled
                  />
                }
                label={
                  <Box>
                    <Typography variant="h6" display="flex" alignItems="center" gap={1}>
                      🔒 Cookies Cần Thiết
                    </Typography>
                  </Box>
                }
              />
              <Typography variant="body2" color="text.secondary" ml={4}>
                Những cookies này là cần thiết cho hoạt động cơ bản của website như 
                xác thực, bảo mật và điều hướng. Bạn không thể tắt chúng.
              </Typography>
              <Typography variant="caption" color="primary" ml={4} display="block" mt={1}>
                Ví dụ: idToken, accessToken, refreshToken, sessionID
              </Typography>
            </Box>

            <Divider />

            {/* Functional Cookies */}
            <Box my={3}>
              <FormControlLabel
                control={
                  <Checkbox 
                    checked={preferences.functional}
                    onChange={handleChange('functional')}
                  />
                }
                label={
                  <Box>
                    <Typography variant="h6" display="flex" alignItems="center" gap={1}>
                      ⚙️ Cookies Chức Năng
                    </Typography>
                  </Box>
                }
              />
              <Typography variant="body2" color="text.secondary" ml={4}>
                Giúp lưu các tùy chọn và cài đặt của bạn như ngôn ngữ, múi giờ, 
                chủ đề giao diện để cải thiện trải nghiệm sử dụng.
              </Typography>
              <Typography variant="caption" color="primary" ml={4} display="block" mt={1}>
                Ví dụ: theme_preference, language_selection, user_settings
              </Typography>
            </Box>

            <Divider />

            {/* Analytics Cookies */}
            <Box my={3}>
              <FormControlLabel
                control={
                  <Checkbox 
                    checked={preferences.analytics}
                    onChange={handleChange('analytics')}
                  />
                }
                label={
                  <Box>
                    <Typography variant="h6" display="flex" alignItems="center" gap={1}>
                      📊 Cookies Phân Tích
                    </Typography>
                  </Box>
                }
              />
              <Typography variant="body2" color="text.secondary" ml={4}>
                Giúp chúng tôi hiểu cách người dùng tương tác với website để cải thiện 
                dịch vụ và sửa lỗi. Dữ liệu được thu thập ẩn danh.
              </Typography>
              <Typography variant="caption" color="primary" ml={4} display="block" mt={1}>
                Ví dụ: Google Analytics (_ga, _gid), Mixpanel, Hotjar
              </Typography>
            </Box>

            <Divider />

            {/* Marketing Cookies */}
            <Box my={3}>
              <FormControlLabel
                control={
                  <Checkbox 
                    checked={preferences.marketing}
                    onChange={handleChange('marketing')}
                  />
                }
                label={
                  <Box>
                    <Typography variant="h6" display="flex" alignItems="center" gap={1}>
                      📢 Cookies Marketing
                    </Typography>
                  </Box>
                }
              />
              <Typography variant="body2" color="text.secondary" ml={4}>
                Được sử dụng để hiển thị quảng cáo phù hợp với sở thích của bạn 
                trên các website khác và đo lường hiệu quả chiến dịch.
              </Typography>
              <Typography variant="caption" color="primary" ml={4} display="block" mt={1}>
                Ví dụ: Facebook Pixel, Google Ads, LinkedIn Insight
              </Typography>
            </Box>
          </FormGroup>

          <Divider sx={{ my: 3 }} />

          <Box display="flex" gap={2} flexWrap="wrap">
            <Button 
              variant="contained" 
              color="primary" 
              onClick={handleSave}
              startIcon={<CookieIcon />}
            >
              Lưu cài đặt
            </Button>
            <Button 
              variant="outlined" 
              onClick={handleAcceptAll}
            >
              Chấp nhận tất cả
            </Button>
            <Button 
              variant="outlined" 
              color="inherit"
              onClick={handleRejectAll}
            >
              Chỉ cần thiết
            </Button>
          </Box>

          <Typography variant="caption" color="text.secondary" display="block" mt={2}>
            Cập nhật lần cuối: {new Date().toLocaleDateString('vi-VN')}
          </Typography>
        </CardContent>
      </Card>

      <Box mt={3}>
        <Typography variant="body2" color="text.secondary">
          Để biết thêm chi tiết về cách chúng tôi sử dụng cookies, vui lòng đọc{' '}
          <a href="/cookie-policy" style={{ color: 'inherit', textDecoration: 'underline' }}>
            Chính sách Cookie
          </a>
          {' '}và{' '}
          <a href="/privacy-policy" style={{ color: 'inherit', textDecoration: 'underline' }}>
            Chính sách Quyền riêng tư
          </a>
          .
        </Typography>
      </Box>
    </Box>
  );
};

export default CookieSettings;
