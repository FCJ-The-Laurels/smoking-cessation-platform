import React from 'react';
import { Container, Card } from '../ui/index.jsx';
import { FiCheckCircle, FiMessageCircle, FiHeart, FiTrendingUp } from 'react-icons/fi';

const features = [
  {
    icon: FiCheckCircle,
    title: 'Lộ trình cá nhân hoá',
    desc: 'Kế hoạch cai thuốc theo từng giai đoạn, phù hợp với nhịp sống của bạn.',
  },
  {
    icon: FiMessageCircle,
    title: 'Chat realtime với Coach',
    desc: 'Nhận hỗ trợ ngay lập tức qua AppSync subscription, không cần polling.',
  },
  {
    icon: FiHeart,
    title: 'Theo dõi sức khoẻ',
    desc: 'Ghi nhận tiến bộ, lượt hút tránh được, nhịp tim và cảm xúc mỗi ngày.',
  },
  {
    icon: FiTrendingUp,
    title: 'Mục tiêu & báo cáo',
    desc: 'Nhắc nhở, thống kê hàng tuần giúp bạn giữ động lực và bám sát mục tiêu.',
  },
];

export default function FeatureHighlightsSection() {
  return (
    <section className="py-16 bg-neutral-50" id="features">
      <Container>
        <div className="text-center mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-primary-500 font-semibold">
            Hành trình cai thuốc
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mt-2">
            Những gì bạn nhận được
          </h2>
          <p className="text-neutral-600 mt-3 max-w-2xl mx-auto">
            Kết hợp coaching người thật với AI real-time, AppSync cho chat tức thì và cập nhật tiến độ liên tục.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Card key={f.title} className="p-5 h-full hover:shadow-lg transition-shadow">
              <div className="w-11 h-11 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">{f.title}</h3>
              <p className="text-sm text-neutral-600">{f.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}



