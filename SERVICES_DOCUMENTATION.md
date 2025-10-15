# Services Documentation

Tài liệu hướng dẫn sử dụng các services trong ứng dụng Smoking Cessation Platform.

## 📑 Mục lục

1. [User Service](#user-service)
2. [Smoking Profile Service](#smoking-profile-service)
3. [Daily Progress Service](#daily-progress-service)
4. [Health Metrics Service](#health-metrics-service)
5. [Goals Service](#goals-service)
6. [Journal Service](#journal-service)
7. [Achievements Service](#achievements-service)
8. [Community Service](#community-service)
9. [Usage Examples](#usage-examples)

---

## User Service

Quản lý thông tin người dùng, profile, preferences.

### Methods

#### `getProfile()`
Lấy thông tin profile của user hiện tại.

```javascript
import { userService } from '@/service';

const profile = await userService.getProfile();
// Returns: { id, name, email, avatar, ... }
```

#### `updateProfile(profileData)`
Cập nhật thông tin profile.

```javascript
await userService.updateProfile({
  fullName: 'Nguyễn Văn A',
  phone: '0912345678',
});
```

#### `uploadAvatar(file)`
Upload avatar mới.

```javascript
const file = document.querySelector('input[type="file"]').files[0];
const result = await userService.uploadAvatar(file);
// Returns: { avatarUrl: '...' }
```

#### `getUserInfo()`
Lấy thông tin chi tiết (địa chỉ, ngày sinh, giới tính).

```javascript
const info = await userService.getUserInfo();
// Returns: { dateOfBirth, gender, province, district, ward, address }
```

#### `getPreferences()`
Lấy preferences (cài đặt) của user.

```javascript
const prefs = await userService.getPreferences();
// Returns: { emailNotifications, pushNotifications, theme, language }
```

---

## Smoking Profile Service

Quản lý hồ sơ hút thuốc và các lần cố gắng cai thuốc.

### Methods

#### `getProfile()`
Lấy smoking profile.

```javascript
import { smokingProfileService } from '@/service';

const profile = await smokingProfileService.getProfile();
// Returns: { cigarettesPerDay, yearsSmoked, pricePerPack, ... }
```

#### `createProfile(profileData)`
Tạo smoking profile mới.

```javascript
await smokingProfileService.createProfile({
  cigarettesPerDay: 20,
  yearsSmoked: 10,
  pricePerPack: 35000,
  cigarettesPerPack: 20,
  startSmokingDate: '2014-01-01',
  triggers: ['stress', 'coffee', 'alcohol'],
  motivationToQuit: 'Vì sức khỏe gia đình',
});
```

#### `startQuit(quitData)`
Bắt đầu cai thuốc.

```javascript
await smokingProfileService.startQuit({
  quitDate: '2025-01-01',
  method: 'cold_turkey', // cold_turkey | gradual | nicotine_replacement | medication
  goals: ['Cải thiện sức khỏe', 'Tiết kiệm tiền'],
  notes: 'Quyết tâm cai thuốc lần này',
});
```

#### `calculateSavings()`
Tính toán tiết kiệm (tiền & sức khỏe).

```javascript
const savings = await smokingProfileService.calculateSavings();
// Returns: { daysQuit, moneySaved, cigarettesAvoided, lifeRegained }
```

---

## Daily Progress Service

Tracking tiến độ hàng ngày và cravings.

### Methods

#### `getToday()`
Lấy progress hôm nay.

```javascript
import { dailyProgressService } from '@/service';

const today = await dailyProgressService.getToday();
```

#### `create(progressData)`
Tạo daily progress.

```javascript
await dailyProgressService.create({
  date: '2025-10-15',
  cigarettesSmoked: 0,
  moodRating: 8,
  stressLevel: 3,
  cravingIntensity: 4,
  exercised: true,
  waterIntake: 2000,
  notes: 'Ngày tốt lành',
});
```

#### `logCraving(cravingData)`
Ghi lại cơn thèm thuốc.

```javascript
await dailyProgressService.logCraving({
  intensity: 7,
  trigger: 'Căng thẳng công việc',
  location: 'Văn phòng',
  activity: 'Làm việc',
  copingStrategy: 'Uống nước, hít thở sâu',
  resisted: true,
  notes: 'Chống lại thành công',
});
```

#### `calculateStreak()`
Tính số ngày liên tiếp không hút thuốc.

```javascript
const streak = await dailyProgressService.calculateStreak();
// Returns: { currentStreak: 15, longestStreak: 30 }
```

#### `quickLogCigarettes(count)`
Ghi nhanh số điếu hút.

```javascript
await dailyProgressService.quickLogCigarettes(5);
```

---

## Health Metrics Service

Tracking các chỉ số sức khỏe và recovery timeline.

### Methods

#### `getLatest()`
Lấy chỉ số sức khỏe mới nhất.

```javascript
import { healthMetricsService } from '@/service';

const latest = await healthMetricsService.getLatest();
```

#### `create(metricsData)`
Tạo health metrics mới.

```javascript
await healthMetricsService.create({
  date: '2025-10-15',
  metricType: 'heart_rate', // heart_rate | blood_pressure | lung_capacity | weight
  value: 72,
  unit: 'bpm',
  notes: 'Đo buổi sáng',
});
```

#### `getRecoveryTimeline()`
Lấy timeline phục hồi sức khỏe.

```javascript
const timeline = await healthMetricsService.getRecoveryTimeline();
```

#### `calculateHealthImprovements(quitDate)`
Tính toán cải thiện sức khỏe dựa trên ngày cai thuốc.

```javascript
const improvements = healthMetricsService.calculateHealthImprovements('2025-01-01');
// Returns: { daysSinceQuit, achieved: [...], nextMilestone: {...} }
```

#### Quick Log Methods
```javascript
// Ghi nhanh nhịp tim
await healthMetricsService.logHeartRate(72);

// Ghi nhanh huyết áp
await healthMetricsService.logBloodPressure(120, 80);

// Ghi nhanh cân nặng
await healthMetricsService.logWeight(70);
```

---

## Goals Service

Quản lý mục tiêu cai thuốc.

### Methods

#### `getActive()`
Lấy danh sách goals đang active.

```javascript
import { goalsService } from '@/service';

const activeGoals = await goalsService.getActive();
```

#### `create(goalData)`
Tạo goal mới.

```javascript
await goalsService.create({
  title: 'Cai thuốc 30 ngày',
  description: 'Hoàn thành một tháng không hút thuốc',
  category: 'health', // health | financial | social | personal
  targetDate: '2025-11-15',
  targetValue: 30,
  currentValue: 0,
  unit: 'days',
  priority: 'high', // high | medium | low
});
```

#### `updateProgress(id, currentValue, notes)`
Cập nhật tiến độ goal.

```javascript
await goalsService.updateProgress('goal123', 15, 'Đã hoàn thành 50%');
```

#### `complete(id, notes)`
Đánh dấu goal hoàn thành.

```javascript
await goalsService.complete('goal123', 'Đã hoàn thành mục tiêu!');
```

#### `getGoalTemplates()`
Lấy danh sách goal templates có sẵn.

```javascript
const templates = goalsService.getGoalTemplates();
// Returns: Array of predefined goal templates
```

#### `createFromTemplate(template, daysToComplete)`
Tạo goal từ template.

```javascript
const templates = goalsService.getGoalTemplates();
await goalsService.createFromTemplate(templates[0], 30);
```

---

## Journal Service

Quản lý nhật ký và mood tracking.

### Methods

#### `getToday()`
Lấy journal entry hôm nay.

```javascript
import { journalService } from '@/service';

const today = await journalService.getToday();
```

#### `create(journalData)`
Tạo journal entry mới.

```javascript
await journalService.create({
  date: '2025-10-15',
  title: 'Ngày thứ 15 cai thuốc',
  content: 'Hôm nay tôi cảm thấy rất tốt...',
  mood: 'happy', // happy | good | neutral | sad | stressed | anxious
  energyLevel: 8,
  sleepQuality: 7,
  tags: ['success', 'motivated'],
  isPrivate: false,
});
```

#### `getMoodHistory(params)`
Lấy lịch sử mood.

```javascript
const moodHistory = await journalService.getMoodHistory({ days: 30 });
```

#### `getMoodOptions()`
Lấy danh sách mood options.

```javascript
const moods = journalService.getMoodOptions();
// Returns: [{ value: 'happy', label: 'Vui vẻ', emoji: '😄', color: '#4CAF50' }, ...]
```

#### `getJournalPrompts()`
Lấy gợi ý viết nhật ký.

```javascript
const prompts = journalService.getJournalPrompts();
// Returns: Array of journal writing prompts
```

#### `calculateJournalStreak(entries)`
Tính streak viết nhật ký.

```javascript
const entries = await journalService.getList();
const streak = journalService.calculateJournalStreak(entries);
// Returns: { currentStreak: 7, longestStreak: 15, totalEntries: 50 }
```

---

## Achievements Service

Quản lý thành tựu, huy hiệu, cấp độ.

### Methods

#### `getAllAchievements()`
Lấy danh sách tất cả achievements có sẵn.

```javascript
import { achievementsService } from '@/service';

const allAchievements = await achievementsService.getAllAchievements();
```

#### `getUserAchievements()`
Lấy achievements của user.

```javascript
const userAchievements = await achievementsService.getUserAchievements();
```

#### `unlockAchievement(achievementId)`
Unlock achievement.

```javascript
await achievementsService.unlockAchievement('smoke_free_week');
```

#### `getBadges()`
Lấy danh sách badges.

```javascript
const badges = await achievementsService.getBadges();
```

#### `calculateLevel(points)`
Tính level dựa trên points.

```javascript
const levelInfo = achievementsService.calculateLevel(350);
// Returns: { 
//   currentLevel: 3, 
//   currentLevelTitle: 'Chiến binh',
//   totalPoints: 350,
//   nextLevel: 4,
//   pointsToNextLevel: 150,
//   progressToNextLevel: 50
// }
```

#### `getAchievementTemplates()`
Lấy danh sách achievement templates.

```javascript
const templates = achievementsService.getAchievementTemplates();
```

#### `checkAchievements(userStats)`
Kiểm tra achievements tự động.

```javascript
const userStats = {
  daysQuit: 7,
  moneySaved: 150000,
  cravingsResisted: 15,
  // ...
};
const unlocked = achievementsService.checkAchievements(userStats);
```

---

## Community Service

Quản lý posts, comments, reactions trong cộng đồng.

### Methods

#### `getPosts(params)`
Lấy danh sách posts.

```javascript
import { communityService } from '@/service';

const posts = await communityService.getPosts({
  page: 1,
  limit: 10,
  sort: 'recent', // recent | popular | trending
  category: 'story',
});
```

#### `createPost(postData)`
Tạo post mới.

```javascript
await communityService.createPost({
  title: 'Ngày thứ 30 cai thuốc thành công!',
  content: 'Tôi rất vui vì đã hoàn thành 30 ngày...',
  category: 'success', // story | question | tip | support | success | challenge
  tags: ['30days', 'success'],
  images: ['url1', 'url2'],
});
```

#### `addComment(postId, commentData)`
Thêm comment.

```javascript
await communityService.addComment('post123', {
  content: 'Chúc mừng bạn!',
  parentId: null, // hoặc ID của comment cha nếu là reply
});
```

#### `likePost(postId)`
Like một post.

```javascript
await communityService.likePost('post123');
```

#### `unlikePost(postId)`
Unlike một post.

```javascript
await communityService.unlikePost('post123');
```

#### `getCategories()`
Lấy danh sách categories.

```javascript
const categories = communityService.getCategories();
// Returns: [{ value: 'story', label: 'Câu chuyện', icon: '📖', ... }, ...]
```

#### `getTrendingPosts(limit)`
Lấy posts trending.

```javascript
const trending = await communityService.getTrendingPosts(10);
```

#### `searchPosts(query, filters)`
Tìm kiếm posts.

```javascript
const results = await communityService.searchPosts('cai thuốc', {
  category: 'tip',
  sort: 'popular',
});
```

---

## Usage Examples

### Example 1: Dashboard Component

```javascript
import { 
  userService, 
  smokingProfileService, 
  dailyProgressService 
} from '@/service';

function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [profile, savings, todayProgress] = await Promise.all([
        userService.getProfile(),
        smokingProfileService.calculateSavings(),
        dailyProgressService.getToday(),
      ]);

      setStats({ profile, savings, todayProgress });
    } catch (error) {
      console.error('Error loading dashboard:', error);
    }
  };

  return (
    <div>
      <h1>Xin chào, {stats?.profile?.fullName}</h1>
      <p>Tiết kiệm: {stats?.savings?.moneySaved} VNĐ</p>
      <p>Số ngày cai: {stats?.savings?.daysQuit}</p>
    </div>
  );
}
```

### Example 2: Log Craving

```javascript
import { dailyProgressService } from '@/service';

async function handleLogCraving(data) {
  try {
    await dailyProgressService.logCraving({
      intensity: data.intensity,
      trigger: data.trigger,
      location: data.location,
      copingStrategy: data.strategy,
      resisted: data.resisted,
      notes: data.notes,
    });

    toast.success('Đã ghi lại cơn thèm thuốc');
  } catch (error) {
    toast.error('Lỗi: ' + error.message);
  }
}
```

### Example 3: Create Goal

```javascript
import { goalsService } from '@/service';

function GoalCreator() {
  const handleCreateGoal = async (formData) => {
    try {
      await goalsService.create({
        title: formData.title,
        description: formData.description,
        category: formData.category,
        targetDate: formData.targetDate,
        targetValue: formData.targetValue,
        currentValue: 0,
        unit: formData.unit,
        priority: formData.priority,
      });

      toast.success('Mục tiêu đã được tạo!');
    } catch (error) {
      toast.error('Lỗi: ' + error.message);
    }
  };

  // ... render form
}
```

### Example 4: Community Feed

```javascript
import { communityService } from '@/service';

function CommunityFeed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const data = await communityService.getPosts({
      page: 1,
      limit: 20,
      sort: 'recent',
    });
    setPosts(data);
  };

  const handleLike = async (postId) => {
    await communityService.likePost(postId);
    loadPosts(); // Refresh
  };

  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <button onClick={() => handleLike(post.id)}>
            👍 {post.likesCount}
          </button>
        </div>
      ))}
    </div>
  );
}
```

---

## Error Handling

Tất cả services đều throw error khi có lỗi. Nên sử dụng try-catch:

```javascript
try {
  const result = await userService.getProfile();
  // Success handling
} catch (error) {
  console.error('Error:', error);
  // Error có structure: { status, message, originalError }
  toast.error(error.message);
}
```

---

## Best Practices

1. **Sử dụng async/await** thay vì promises
2. **Always handle errors** với try-catch
3. **Show loading states** khi gọi API
4. **Use Promise.all** cho multiple requests độc lập
5. **Cache data** khi có thể để giảm API calls
6. **Validate input** trước khi gọi service

---

## API Configuration

Tất cả services sử dụng API config từ `src/config/api.config.js`.

Để thay đổi base URL hoặc timeout:

```javascript
// .env file
VITE_API_BASE_URL=https://your-api.com
VITE_API_TIMEOUT=30000
```

---

## Notes

- Tất cả services đã được config sẵn authentication tự động (inject token)
- Auto refresh token khi hết hạn
- Tất cả timestamps sử dụng ISO 8601 format
- Pagination mặc định: page 1, limit 10
