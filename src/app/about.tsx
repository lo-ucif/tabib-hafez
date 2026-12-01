import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FadeInView } from '@/components/animated';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';

export default function AboutScreen() {
  return (
    <AppBackground>
      <AppHeader variant="about" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <FadeInView index={0} direction="zoom" style={styles.versionPill}>
          <Text style={styles.versionText}>نسخة 1.0</Text>
        </FadeInView>

        <FadeInView index={1} direction="up" style={styles.card}>
          <Text style={styles.paragraph}>
            الطبيب الحافظ هي منصة تعليمية متكاملة تهدف إلى تطوير تجربة تعليم وحفظ القرآن الكريم من خلال توظيف أحدث التقنيات الرقمية لتوفير بيئة تعليمية تفاعلية تجمع بين الطلاب، والمعلمين، والمشرفين، وأولياء الأمور في مكان واحد. صُممت المنصة لتسهيل إدارة الحلقات القرآنية، وتنظيم عمليات الحفظ والمراجعة، ومتابعة تقدم الطلاب بشكل دقيق، مما يسهم في رفع جودة التعليم وتحقيق أهداف الحفظ بطريقة منظمة وفعّالة.
          </Text>
          <Text style={styles.paragraph}>
            توفر المنصة للطلاب تجربة تعليمية مرنة تساعدهم على متابعة خطط الحفظ اليومية والأسبوعية، والاطلاع على الواجبات والمراجعات، ومعرفة مواعيد الحلقات، واستلام التنبيهات المهمة، بالإضافة إلى متابعة مستوى الإنجاز والإحصائيات الشخصية التي تعكس تقدمهم في رحلة حفظ القرآن الكريم. كما تشجع المنصة الطلاب على الاستمرار من خلال نظام تحفيزي يعتمد على الإنجازات والشهادات والنقاط التي تعزز روح المنافسة الإيجابية.
          </Text>
          <Text style={styles.paragraph}>
            أما المعلمون، فتمنحهم المنصة مجموعة متكاملة من الأدوات لإدارة الحلقات بسهولة، بدءًا من تسجيل حضور الطلاب، وتقييم الأداء، وتوثيق الأخطاء والتجويد، وصولًا إلى إعداد خطط الحفظ والمراجعة وإصدار التقارير التفصيلية لكل طالب. كما يمكنهم التواصل المباشر مع الطلاب وأولياء الأمور وإرسال الإعلانات والتنبيهات المهمة في أي وقت.
          </Text>
          <Text style={styles.paragraph}>
            وتوفر المنصة للمشرفين والإدارة لوحة تحكم شاملة تمكنهم من إدارة المعلمين والطلاب والحلقات، ومراقبة الأداء العام، وتحليل الإحصائيات، وإعداد التقارير، وإدارة الجداول والاختبارات والشهادات، مما يساعد على اتخاذ القرارات بناءً على بيانات دقيقة ومحدثة.
          </Text>
        </FadeInView>
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 50,
    gap: 12,
    alignItems: 'center',
  },
  versionPill: {
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    paddingHorizontal: 20,
    paddingVertical: 6,
    ...Shadows.soft,
  },
  versionText: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Palette.darkText,
  },
  card: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    padding: 18,
    gap: 14,
    ...Shadows.card,
  },
  paragraph: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    lineHeight: 24,
    color: Palette.darkText,
    textAlign: 'center',
  },
});
