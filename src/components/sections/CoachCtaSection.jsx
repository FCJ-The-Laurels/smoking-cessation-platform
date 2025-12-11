import React from 'react';
import { Container, Card, Button } from '../ui/index.jsx';
import { FiMessageSquare, FiStar, FiShield } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const coachItems = [
  {
    icon: FiStar,
    title: 'Coach được chọn lọc',
    desc: 'Mỗi coach tối đa 3 học viên để đảm bảo chất lượng hỗ trợ.',
  },
  {
    icon: FiMessageSquare,
    title: 'Chat realtime',
    desc: 'Nhận phản hồi tức thì qua AppSync subscriptions, không chờ đợi.',
  },
  {
    icon: FiShield,
    title: 'Bảo mật & riêng tư',
    desc: 'Dữ liệu được bảo vệ, chỉ coach của bạn mới xem được hội thoại.',
  },
];

export default function CoachCtaSection() {
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-white" id="coach">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-primary-500 font-semibold">
              Coach đồng hành
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mt-2">
              Nâng cấp để kết nối Coach ngay
            </h2>
            <p className="text-neutral-600 mt-3">
              Nếu bạn chưa thấy nút “Chọn Coach”, hãy nâng cấp VIP để mở khóa hỗ trợ 1-1 và nhắn tin realtime.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <Button onClick={() => navigate('/chat')} variant="primary">
                Đi tới Chat
              </Button>
              <Button onClick={() => navigate('/payment/history')} variant="outline">
                Nâng cấp VIP
              </Button>
            </div>
          </div>

          <Card className="p-6 grid gap-4">
            {coachItems.map((item) => (
              <div key={item.title} className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3>
                  <p className="text-sm text-neutral-600">{item.desc}</p>
                </div>
              </div>
            ))}
            <div className="rounded-lg border border-dashed border-primary-200 p-4 text-sm text-primary-700 bg-primary-50">
              Mẹo: Đã VIP nhưng chưa thấy Coach? Hãy chọn trong trang Chat, hoặc liên hệ hỗ trợ để gán Coach cho bạn.
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}



