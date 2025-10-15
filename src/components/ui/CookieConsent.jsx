import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogActions } from '@mui/material';
import { Button, Typography, Box, Checkbox, FormControlLabel, FormGroup } from '@mui/material';
import CookieIcon from '@mui/icons-material/Cookie';

/**
 * Cookie Consent Modal Component
 * Hiển thị khi user lần đầu truy cập để xin phép sử dụng cookies
 */
const CookieConsent = () => {
  const [open, setOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true, // Luôn bắt buộc
    functional: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    // Kiểm tra xem user đã đồng ý cookie chưa
    const consentGiven = localStorage.getItem('cookieConsent');
    
    if (!consentGiven) {
      // Delay 1s để tránh hiện ngay khi vào trang
      const timer = setTimeout(() => {
        setOpen(true);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const consent = {
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
    };
    
    localStorage.setItem('cookieConsent', JSON.stringify(consent));
    setOpen(false);
    
    // Trigger event để các service khác biết
    window.dispatchEvent(new CustomEvent('cookieConsentGiven', { detail: consent }));
  };

  const handleAcceptSelected = () => {
    const consent = {
      ...preferences,
      timestamp: new Date().toISOString(),
    };
    
    localStorage.setItem('cookieConsent', JSON.stringify(consent));
    setOpen(false);
    
    window.dispatchEvent(new CustomEvent('cookieConsentGiven', { detail: consent }));
  };

  const handleRejectAll = () => {
    const consent = {
      necessary: true, // Chỉ giữ necessary cookies
      functional: false,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
    };
    
    localStorage.setItem('cookieConsent', JSON.stringify(consent));
    setOpen(false);
    
    window.dispatchEvent(new CustomEvent('cookieConsentGiven', { detail: consent }));
  };

  const handlePreferenceChange = (category) => (event) => {
    if (category === 'necessary') return; // Không cho tắt necessary cookies
    
    setPreferences({
      ...preferences,
      [category]: event.target.checked,
    });
  };

  return (
    <Dialog 
      open={open} 
      maxWidth="md" 
      fullWidth
      disableEscapeKeyDown
      PersistentBackdrop
    >
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <CookieIcon color="primary" />
          <Typography variant="h6" component="span">
            🍪 Chúng tôi sử dụng Cookies
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Typography variant="body1" paragraph>
          Chúng tôi sử dụng cookies để cải thiện trải nghiệm của bạn, phân tích lưu lượng truy cập 
          và cá nhân hóa nội dung. Bằng cách nhấp "Chấp nhận tất cả", bạn đồng ý với việc sử dụng 
          TẤT CẢ cookies.
        </Typography>

        {!showDetails ? (
          <Button 
            onClick={() => setShowDetails(true)} 
            variant="text" 
            size="small"
          >
            Tùy chỉnh cài đặt Cookie
          </Button>
        ) : (
          <Box mt={2}>
            <Typography variant="subtitle2" gutterBottom fontWeight="bold">
              Chi tiết các loại Cookie:
            </Typography>
            
            <FormGroup>
              {/* Necessary Cookies */}
              <Box mb={2} p={2} bgcolor="grey.50" borderRadius={1}>
                <FormControlLabel
                  control={
                    <Checkbox 
                      checked={preferences.necessary} 
                      disabled
                    />
                  }
                  label={
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold">
                        🔒 Cookies Cần Thiết (Bắt buộc)
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Cần thiết cho hoạt động cơ bản của website như đăng nhập, 
                        bảo mật và quản lý phiên làm việc.
                      </Typography>
                    </Box>
                  }
                />
              </Box>

              {/* Functional Cookies */}
              <Box mb={2} p={2} bgcolor="grey.50" borderRadius={1}>
                <FormControlLabel
                  control={
                    <Checkbox 
                      checked={preferences.functional}
                      onChange={handlePreferenceChange('functional')}
                    />
                  }
                  label={
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold">
                        ⚙️ Cookies Chức Năng
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Giúp lưu các tùy chọn của bạn (ngôn ngữ, chủ đề, ...) 
                        và cải thiện trải nghiệm sử dụng.
                      </Typography>
                    </Box>
                  }
                />
              </Box>

              {/* Analytics Cookies */}
              <Box mb={2} p={2} bgcolor="grey.50" borderRadius={1}>
                <FormControlLabel
                  control={
                    <Checkbox 
                      checked={preferences.analytics}
                      onChange={handlePreferenceChange('analytics')}
                    />
                  }
                  label={
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold">
                        📊 Cookies Phân Tích
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Giúp chúng tôi hiểu cách bạn sử dụng website để cải thiện 
                        dịch vụ (Google Analytics, ...).
                      </Typography>
                    </Box>
                  }
                />
              </Box>

              {/* Marketing Cookies */}
              <Box mb={2} p={2} bgcolor="grey.50" borderRadius={1}>
                <FormControlLabel
                  control={
                    <Checkbox 
                      checked={preferences.marketing}
                      onChange={handlePreferenceChange('marketing')}
                    />
                  }
                  label={
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold">
                        📢 Cookies Marketing
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Được sử dụng để hiển thị quảng cáo phù hợp với sở thích của bạn.
                      </Typography>
                    </Box>
                  }
                />
              </Box>
            </FormGroup>

            <Typography variant="caption" color="text.secondary" display="block" mt={2}>
              Bạn có thể thay đổi cài đặt này bất cứ lúc nào trong phần Cài đặt Cookie.
            </Typography>
          </Box>
        )}

        <Box mt={2}>
          <Typography variant="body2" color="text.secondary">
            Đọc thêm về{' '}
            <a href="/privacy-policy" style={{ color: 'inherit', textDecoration: 'underline' }}>
              Chính sách quyền riêng tư
            </a>{' '}
            và{' '}
            <a href="/cookie-policy" style={{ color: 'inherit', textDecoration: 'underline' }}>
              Chính sách Cookie
            </a>
            .
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2, gap: 1 }}>
        {showDetails ? (
          <>
            <Button onClick={handleRejectAll} variant="outlined" color="inherit">
              Từ chối tất cả
            </Button>
            <Button onClick={handleAcceptSelected} variant="contained" color="primary">
              Lưu lựa chọn
            </Button>
          </>
        ) : (
          <>
            <Button onClick={handleRejectAll} variant="outlined" color="inherit">
              Chỉ cần thiết
            </Button>
            <Button onClick={handleAcceptAll} variant="contained" color="primary">
              Chấp nhận tất cả
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default CookieConsent;
