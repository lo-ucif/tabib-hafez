import React from 'react';
import { View } from 'react-native';

import ChartAttendanceDonutSvg from '@/assets/figma/chart_attendance_donut.svg';
import ChartHifzDonutSvg from '@/assets/figma/chart_hifz_donut.svg';
import IconAnnouncementSvg from '@/assets/figma/icon_announcement.svg';
import IconAttendanceSvg from '@/assets/figma/icon_attendance.svg';
import IconBellSvg from '@/assets/figma/icon_bell.svg';
import IconBellWhiteSvg from '@/assets/figma/icon_bell_white.svg';
import IconBookFilledSvg from '@/assets/figma/icon_book_filled.svg';
import IconCalculatorSvg from '@/assets/figma/icon_calculator.svg';
import IconCertificateSvg from '@/assets/figma/icon_certificate.svg';
import IconChatGptSvg from '@/assets/figma/icon_chatgpt.svg';
import IconContactSvg from '@/assets/figma/icon_contact.svg';
import IconDoctorSvg from '@/assets/figma/icon_doctor.svg';
import IconEmailSvg from '@/assets/figma/icon_email.svg';
import IconEpisodes1Svg from '@/assets/figma/icon_episodes_1.svg';
import IconEpisodes2Svg from '@/assets/figma/icon_episodes_2.svg';
import IconExcuseSvg from '@/assets/figma/icon_excuse.svg';
import IconFaqSvg from '@/assets/figma/icon_faq.svg';
import IconGraduationSvg from '@/assets/figma/icon_graduation.svg';
import IconInfoSvg from '@/assets/figma/icon_info.svg';
import IconLiveHelpSvg from '@/assets/figma/icon_live_help.svg';
import IconLogoutSvg from '@/assets/figma/icon_logout.svg';
import IconMailSvg from '@/assets/figma/icon_mail.svg';
import IconPasswordSvg from '@/assets/figma/icon_password.svg';
import IconPersonSvg from '@/assets/figma/icon_person.svg';
import IconPhoneSvg from '@/assets/figma/icon_phone.svg';
import IconPlaceSvg from '@/assets/figma/icon_place.svg';
import IconPresentationSvg from '@/assets/figma/icon_presentation.svg';
import IconProfileMenuSvg from '@/assets/figma/icon_profile_menu.svg';
import IconRankingSvg from '@/assets/figma/icon_ranking.svg';
import IconReportSvg from '@/assets/figma/icon_report.svg';
import IconRequestsSvg from '@/assets/figma/icon_requests.svg';
import IconSearchSvg from '@/assets/figma/icon_search.svg';
import IconSendSvg from '@/assets/figma/icon_send.svg';
import IconSettingsSvg from '@/assets/figma/icon_settings.svg';
import IconStatsSvg from '@/assets/figma/icon_stats.svg';
import IconStatus1Svg from '@/assets/figma/icon_status_1.svg';
import IconStatus2Svg from '@/assets/figma/icon_status_2.svg';
import IconSuccessCircleSvg from '@/assets/figma/icon_success_circle.svg';
import IconTasksSvg from '@/assets/figma/icon_tasks.svg';
import IconUserSvg from '@/assets/figma/icon_user.svg';
import IconVideoDarkSvg from '@/assets/figma/icon_video_dark.svg';
import IconVideoWhiteSvg from '@/assets/figma/icon_video_white.svg';
import InputBadgeBgSvg from '@/assets/figma/input_badge_bg.svg';
import TabCircles1Svg from '@/assets/figma/tab_circles_1.svg';
import TabCircles2Svg from '@/assets/figma/tab_circles_2.svg';
import TabCirclesActive1Svg from '@/assets/figma/tab_circles_active_1.svg';
import TabCirclesActive2Svg from '@/assets/figma/tab_circles_active_2.svg';
import TabFollowupActiveSvg from '@/assets/figma/tab_followup_active.svg';
import TabFollowupInactiveSvg from '@/assets/figma/tab_followup_inactive.svg';
import TabHomeActiveSvg from '@/assets/figma/tab_home_active.svg';
import TabHomeInactiveSvg from '@/assets/figma/tab_home_inactive.svg';
import TabMessagesActiveSvg from '@/assets/figma/tab_messages_active.svg';
import TabMessagesInactiveSvg from '@/assets/figma/tab_messages_inactive.svg';
import TabMoreActiveSvg from '@/assets/figma/tab_more_active.svg';
import TabMoreInactiveSvg from '@/assets/figma/tab_more_inactive.svg';
import TooltipArrowSvg from '@/assets/figma/tooltip_arrow.svg';

export const FigmaImages = {
  logoMain: require('@/assets/figma/logo_main.png'),
  logoHeader: require('@/assets/figma/logo_header.png'),
  authPattern: require('@/assets/figma/auth_pattern.png'),
  quraanStand: require('@/assets/figma/quraan_stand.png'),
  doctorQuran: require('@/assets/figma/doctor_quran.png'),
  avatarDoctor: require('@/assets/figma/avatar_doctor.png'),
  quranBook: require('@/assets/figma/quran_book.png'),
  botHafez: require('@/assets/figma/bot_hafez.png'),
};

export function EpisodesIcon({ size = 22 }: { size?: number }) {
  const scale = size / 22;
  return (
    <View style={{ width: size, height: size, position: 'relative' }}>
      <View style={{ position: 'absolute', left: 1.5 * scale, top: 4.5 * scale }}>
        <IconEpisodes1Svg width={18.86 * scale} height={15.71 * scale} />
      </View>
      <View style={{ position: 'absolute', left: 1.5 * scale, top: 4.5 * scale }}>
        <IconEpisodes2Svg width={19.31 * scale} height={16.16 * scale} />
      </View>
    </View>
  );
}

export function TabCirclesIcon({ active }: { active: boolean }) {
  return (
    <View style={{ width: 22, height: 22, position: 'relative' }}>
      <View style={{ position: 'absolute', left: 1.5, top: 4.5 }}>
        {active ? (
          <TabCirclesActive1Svg width={18.86} height={15.71} />
        ) : (
          <TabCircles1Svg width={18.86} height={15.71} />
        )}
      </View>
      <View style={{ position: 'absolute', left: 1.5, top: 4.5 }}>
        {active ? (
          <TabCirclesActive2Svg width={19.31} height={16.16} />
        ) : (
          <TabCircles2Svg width={19.31} height={16.16} />
        )}
      </View>
    </View>
  );
}

export const FigmaSvg = {
  ChartAttendanceDonut: ChartAttendanceDonutSvg,
  ChartHifzDonut: ChartHifzDonutSvg,
  IconAnnouncement: IconAnnouncementSvg,
  IconAttendance: IconAttendanceSvg,
  IconBell: IconBellSvg,
  IconBellWhite: IconBellWhiteSvg,
  IconBookFilled: IconBookFilledSvg,
  IconCalculator: IconCalculatorSvg,
  IconCertificate: IconCertificateSvg,
  IconChatGpt: IconChatGptSvg,
  IconContact: IconContactSvg,
  IconDoctor: IconDoctorSvg,
  IconEmail: IconEmailSvg,
  IconExcuse: IconExcuseSvg,
  IconFaq: IconFaqSvg,
  IconGraduation: IconGraduationSvg,
  IconInfo: IconInfoSvg,
  IconLiveHelp: IconLiveHelpSvg,
  IconLogout: IconLogoutSvg,
  IconMail: IconMailSvg,
  IconPassword: IconPasswordSvg,
  IconPerson: IconPersonSvg,
  IconPhone: IconPhoneSvg,
  IconPlace: IconPlaceSvg,
  IconPresentation: IconPresentationSvg,
  IconProfileMenu: IconProfileMenuSvg,
  IconRanking: IconRankingSvg,
  IconReport: IconReportSvg,
  IconRequests: IconRequestsSvg,
  IconSearch: IconSearchSvg,
  IconSend: IconSendSvg,
  IconSettings: IconSettingsSvg,
  IconStats: IconStatsSvg,
  IconStatus1: IconStatus1Svg,
  IconStatus2: IconStatus2Svg,
  IconSuccessCircle: IconSuccessCircleSvg,
  IconTasks: IconTasksSvg,
  IconUser: IconUserSvg,
  IconVideoDark: IconVideoDarkSvg,
  IconVideoWhite: IconVideoWhiteSvg,
  InputBadgeBg: InputBadgeBgSvg,
  TabFollowupActive: TabFollowupActiveSvg,
  TabFollowupInactive: TabFollowupInactiveSvg,
  TabHomeActive: TabHomeActiveSvg,
  TabHomeInactive: TabHomeInactiveSvg,
  TabMessagesActive: TabMessagesActiveSvg,
  TabMessagesInactive: TabMessagesInactiveSvg,
  TabMoreActive: TabMoreActiveSvg,
  TabMoreInactive: TabMoreInactiveSvg,
  TooltipArrow: TooltipArrowSvg,
};
