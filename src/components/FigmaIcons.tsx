import React from 'react';
import { View } from 'react-native';

import ChartAttendanceDonutSvg from '@/assets/figma/chart_attendance_donut.svg';
import ChartHifzDonutSvg from '@/assets/figma/chart_hifz_donut.svg';
import HafezPlatformLogoSvg from '@/assets/figma/hafez_platform_logo.svg';
import IconAnnouncementSvg from '@/assets/figma/icon_announcement.svg';
import IconArrowCircleRightSvg from '@/assets/figma/icon_arrow_circle_right.svg';
import IconArrowLeftSvg from '@/assets/figma/icon_arrow_left.svg';
import IconAttendanceSvg from '@/assets/figma/icon_attendance.svg';
import IconBellSvg from '@/assets/figma/icon_bell.svg';
import IconBellWhiteSvg from '@/assets/figma/icon_bell_white.svg';
import IconBookFilledSvg from '@/assets/figma/icon_book_filled.svg';
import IconCalculatorSvg from '@/assets/figma/icon_calculator.svg';
import IconCallSvg from '@/assets/figma/icon_call.svg';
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
import IconNotifFilledSvg from '@/assets/figma/icon_notif_filled.svg';
import IconNotifProSvg from '@/assets/figma/icon_notif_pro.svg';
import IconPasswordSvg from '@/assets/figma/icon_password.svg';
import IconPersonSvg from '@/assets/figma/icon_person.svg';
import IconPhoneSvg from '@/assets/figma/icon_phone.svg';
import IconPlaceSvg from '@/assets/figma/icon_place.svg';
import IconPresentationSvg from '@/assets/figma/icon_presentation.svg';
import IconProfileMenuSvg from '@/assets/figma/icon_profile_menu.svg';
import IconRankingSvg from '@/assets/figma/icon_ranking.svg';
import IconReportSvg from '@/assets/figma/icon_report.svg';
import IconRequestsSvg from '@/assets/figma/icon_requests.svg';
import IconSaveSolidSvg from '@/assets/figma/icon_save_solid.svg';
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
import TabNewAccountActiveSvg from '@/assets/figma/tab_new_account_active.svg';
import TabNewAccountInactiveSvg from '@/assets/figma/tab_new_account_inactive.svg';
import TabNewAttendanceActiveSvg from '@/assets/figma/tab_new_attendance_active.svg';
import TabNewAttendanceInactiveSvg from '@/assets/figma/tab_new_attendance_inactive.svg';
import TabNewCirclesActiveSvg from '@/assets/figma/tab_new_circles_active.svg';
import TabNewCirclesInactiveSvg from '@/assets/figma/tab_new_circles_inactive.svg';
import TabNewFollowupActiveSvg from '@/assets/figma/tab_new_followup_active.svg';
import TabNewFollowupInactiveSvg from '@/assets/figma/tab_new_followup_inactive.svg';
import TabNewHomeActiveSvg from '@/assets/figma/tab_new_home_active.svg';
import TabNewHomeInactiveSvg from '@/assets/figma/tab_new_home_inactive.svg';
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
  shifaaHand: require('@/assets/figma/shifaa_hand.png'),
  shifaaLine: require('@/assets/figma/shifaa_line.png'),
  shifaaSub: require('@/assets/figma/shifaa_sub.png'),
  shifaaTop: require('@/assets/figma/shifaa_top.png'),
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

export const FigmaSvg = {
  ChartAttendanceDonut: ChartAttendanceDonutSvg,
  ChartHifzDonut: ChartHifzDonutSvg,
  HafezPlatformLogo: HafezPlatformLogoSvg,
  IconAnnouncement: IconAnnouncementSvg,
  IconArrowCircleRight: IconArrowCircleRightSvg,
  IconArrowLeft: IconArrowLeftSvg,
  IconAttendance: IconAttendanceSvg,
  IconBell: IconBellSvg,
  IconBellWhite: IconBellWhiteSvg,
  IconBookFilled: IconBookFilledSvg,
  IconCalculator: IconCalculatorSvg,
  IconCall: IconCallSvg,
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
  IconNotifFilled: IconNotifFilledSvg,
  IconNotifPro: IconNotifProSvg,
  IconPassword: IconPasswordSvg,
  IconPerson: IconPersonSvg,
  IconPhone: IconPhoneSvg,
  IconPlace: IconPlaceSvg,
  IconPresentation: IconPresentationSvg,
  IconProfileMenu: IconProfileMenuSvg,
  IconRanking: IconRankingSvg,
  IconReport: IconReportSvg,
  IconRequests: IconRequestsSvg,
  IconSaveSolid: IconSaveSolidSvg,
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
  TabNewAccountActive: TabNewAccountActiveSvg,
  TabNewAccountInactive: TabNewAccountInactiveSvg,
  TabNewAttendanceActive: TabNewAttendanceActiveSvg,
  TabNewAttendanceInactive: TabNewAttendanceInactiveSvg,
  TabNewCirclesActive: TabNewCirclesActiveSvg,
  TabNewCirclesInactive: TabNewCirclesInactiveSvg,
  TabNewFollowupActive: TabNewFollowupActiveSvg,
  TabNewFollowupInactive: TabNewFollowupInactiveSvg,
  TabNewHomeActive: TabNewHomeActiveSvg,
  TabNewHomeInactive: TabNewHomeInactiveSvg,
  TooltipArrow: TooltipArrowSvg,
};
