import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaSvg } from '@/components/FigmaIcons';
import { PageBanner } from '@/components/PageBanner';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { RequestCategory, RequestStatus } from '@/data/mockData';

type MainTab = 'questions' | 'tasmee' | 'new';
type StatusFilter = 'الكل' | RequestStatus;

export default function RequestsScreen() {
  const router = useRouter();
  const { requests, addRequest } = useApp();
  const [mainTab, setMainTab] = useState<MainTab>('tasmee');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('الكل');

  const [newCategory, setNewCategory] = useState<RequestCategory>('تسميع');
  const [newCircle, setNewCircle] = useState('حلقة المغرب');
  const [newSurah, setNewSurah] = useState('');
  const [newAyah, setNewAyah] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const visibleRequests = requests.filter((r) => {
    if (mainTab === 'tasmee' && r.category !== 'تسميع') return false;
    if (mainTab === 'questions' && r.category !== 'سؤال للمعلم') return false;
    if (statusFilter !== 'الكل' && r.status !== statusFilter) return false;
    return true;
  });

  const handleSubmit = () => {
    if (!newNotes.trim() && !newSurah.trim()) {
      Alert.alert('تنبيه', 'يرجى إدخال تفاصيل الطلب أو الملاحظات');
      return;
    }
    addRequest({
      category: newCategory,
      circle: newCircle,
      surah: newCategory === 'تسميع' ? newSurah.trim() || 'الكهف' : undefined,
      ayahRange: newCategory === 'تسميع' ? newAyah.trim() || '1–15' : undefined,
      notes: newNotes.trim() || 'طلب جديد من التطبيق',
    });
    setNewSurah('');
    setNewAyah('');
    setNewNotes('');
    setMainTab(newCategory === 'تسميع' ? 'tasmee' : 'questions');
    Alert.alert('تم الإرسال', 'تم إرسال طلبك بنجاح وهو قيد المراجعة.');
  };

  const statuses: StatusFilter[] = ['مرفوض', 'مقبول', 'قيد الانتظار', 'الكل'];

  return (
    <AppBackground>
      <AppHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <PageBanner
          title="التواصل والطلبات"
          icon={<FigmaSvg.IconRequests width={22} height={22} />}
          breadcrumbParent="رجوع"
          onPressBreadcrumb={() => router.back()}
        />

        {/* Top 3 Main Tabs */}
        <View style={styles.mainTabsRow}>
          <Pressable
            style={[styles.mainTab, mainTab === 'questions' && styles.mainTabActive]}
            onPress={() => setMainTab('questions')}>
            <Text
              style={[
                styles.mainTabText,
                mainTab === 'questions' && styles.mainTabTextActive,
              ]}>
              أسئلة المعلم
            </Text>
          </Pressable>

          <Pressable
            style={[styles.mainTab, mainTab === 'tasmee' && styles.mainTabActive]}
            onPress={() => setMainTab('tasmee')}>
            <Text
              style={[
                styles.mainTabText,
                mainTab === 'tasmee' && styles.mainTabTextActive,
              ]}>
              التسميع
            </Text>
          </Pressable>

          <Pressable
            style={[styles.mainTab, mainTab === 'new' && styles.mainTabActive]}
            onPress={() => setMainTab('new')}>
            <Text
              style={[
                styles.mainTabText,
                mainTab === 'new' && styles.mainTabTextActive,
              ]}>
              طلب جديد
            </Text>
          </Pressable>
        </View>

        {mainTab === 'new' ? (
          <View style={styles.formCard}>
            <Text style={styles.formHeading}>تقديم طلب جديد</Text>

            <Text style={styles.inputLabel}>نوع الطلب</Text>
            <View style={styles.typeRow}>
              <Pressable
                style={[
                  styles.typeBtn,
                  newCategory === 'سؤال للمعلم' && styles.typeBtnActive,
                ]}
                onPress={() => setNewCategory('سؤال للمعلم')}>
                <Text
                  style={[
                    styles.typeBtnText,
                    newCategory === 'سؤال للمعلم' && styles.typeBtnTextActive,
                  ]}>
                  سؤال للمعلم
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.typeBtn,
                  newCategory === 'تسميع' && styles.typeBtnActive,
                ]}
                onPress={() => setNewCategory('تسميع')}>
                <Text
                  style={[
                    styles.typeBtnText,
                    newCategory === 'تسميع' && styles.typeBtnTextActive,
                  ]}>
                  تسميع
                </Text>
              </Pressable>
            </View>

            <Text style={styles.inputLabel}>الحلقة</Text>
            <TextInput
              value={newCircle}
              onChangeText={setNewCircle}
              style={styles.textInput}
              textAlign="right"
            />

            {newCategory === 'تسميع' && (
              <>
                <Text style={styles.inputLabel}>السورة</Text>
                <TextInput
                  value={newSurah}
                  onChangeText={setNewSurah}
                  placeholder="مثال: سورة الإسراء"
                  placeholderTextColor={Palette.mutedText}
                  style={styles.textInput}
                  textAlign="right"
                />
                <Text style={styles.inputLabel}>الآيات</Text>
                <TextInput
                  value={newAyah}
                  onChangeText={setNewAyah}
                  placeholder="مثال: 10–20"
                  placeholderTextColor={Palette.mutedText}
                  style={styles.textInput}
                  textAlign="right"
                />
              </>
            )}

            <Text style={styles.inputLabel}>ملاحظاتك</Text>
            <TextInput
              value={newNotes}
              onChangeText={setNewNotes}
              placeholder="اكتب تفاصيل طلبك أو سؤالك للمعلم..."
              placeholderTextColor={Palette.mutedText}
              style={[styles.textInput, styles.textArea]}
              multiline
              textAlign="right"
            />

            <Pressable style={styles.submitBtn} onPress={handleSubmit}>
              <Text style={styles.submitBtnText}>إرسال الطلب</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {/* Status Filter Pills */}
            <View style={styles.filterRow}>
              {statuses.map((st) => {
                const active = statusFilter === st;
                return (
                  <Pressable
                    key={st}
                    style={[styles.filterPill, active && styles.filterPillActive]}
                    onPress={() => setStatusFilter(st)}>
                    <Text
                      style={[
                        styles.filterPillText,
                        active && styles.filterPillTextActive,
                      ]}>
                      {st}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {visibleRequests.map((req) => (
              <View key={req.id} style={styles.reqCard}>
                <View style={styles.reqTop}>
                  <Text
                    style={[
                      styles.reqStatus,
                      req.status === 'مقبول' && { color: Palette.success },
                      req.status === 'مرفوض' && { color: Palette.danger },
                    ]}>
                    {req.status}
                  </Text>
                  <Text style={styles.reqCategory}>{req.category}</Text>
                </View>

                <View style={styles.kvGroup}>
                  <View style={styles.kvRow}>
                    <Text style={styles.kvVal}>{req.circle}</Text>
                    <Text style={styles.kvLbl}>الحلقة : </Text>
                  </View>
                  {req.surah && (
                    <View style={styles.kvRow}>
                      <Text style={styles.kvVal}>{req.surah}</Text>
                      <Text style={styles.kvLbl}>السورة :</Text>
                    </View>
                  )}
                  {req.ayahRange && (
                    <View style={styles.kvRow}>
                      <Text style={styles.kvVal}>{req.ayahRange}</Text>
                      <Text style={styles.kvLbl}>الآيات :</Text>
                    </View>
                  )}
                  <View style={styles.kvRow}>
                    <Text style={styles.kvVal}>{req.date}</Text>
                    <Text style={styles.kvLbl}>تاريخ الطلب :</Text>
                  </View>
                </View>

                <View style={styles.notesBox}>
                  <Text style={styles.notesTitle}>ملاحظاتك :</Text>
                  <Text style={styles.notesText}>{req.notes}</Text>
                </View>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 10,
    paddingTop: 14,
    paddingBottom: 50,
    gap: 12,
  },
  mainTabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  mainTab: {
    flex: 1,
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingVertical: 13,
    alignItems: 'center',
  },
  mainTabActive: {
    backgroundColor: Palette.teal,
  },
  mainTabText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.inactiveText,
  },
  mainTabTextActive: {
    color: Palette.white,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    gap: 8,
  },
  filterPill: {
    flex: 1,
    backgroundColor: Palette.white,
    borderRadius: 12,
    paddingVertical: 7,
    alignItems: 'center',
  },
  filterPillActive: {
    backgroundColor: Palette.teal,
  },
  filterPillText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 10,
    color: Palette.inactiveText,
  },
  filterPillTextActive: {
    color: Palette.white,
  },
  reqCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: 12,
    gap: 10,
    ...Shadows.elevatedCard,
  },
  reqTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reqStatus: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11,
    color: Palette.teal,
  },
  reqCategory: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Palette.navy,
  },
  kvGroup: {
    gap: 4,
  },
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  kvLbl: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.gold,
  },
  kvVal: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.navy,
  },
  notesBox: {
    backgroundColor: Palette.tealNoteBg,
    borderWidth: 1,
    borderColor: Palette.teal,
    borderRadius: 8,
    padding: 10,
    alignItems: 'flex-end',
    gap: 2,
  },
  notesTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.gold,
  },
  notesText: {
    fontFamily: FontFamily.regular,
    fontSize: 11,
    color: Palette.navyMuted75,
    textAlign: 'right',
  },
  formCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: 16,
    gap: 10,
    ...Shadows.card,
  },
  formHeading: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.navy,
    textAlign: 'center',
  },
  inputLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.navy,
    textAlign: 'right',
  },
  typeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  typeBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: Palette.teal,
    borderRadius: Radii.md,
    paddingVertical: 9,
    alignItems: 'center',
  },
  typeBtnActive: {
    backgroundColor: Palette.teal,
  },
  typeBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.teal,
  },
  typeBtnTextActive: {
    color: Palette.white,
  },
  textInput: {
    backgroundColor: Palette.tealTrackBg,
    borderWidth: 1,
    borderColor: Palette.borderLight,
    borderRadius: Radii.md,
    paddingHorizontal: 12,
    height: 44,
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Palette.navy,
  },
  textArea: {
    height: 90,
    paddingTop: 10,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: Palette.navy,
    borderRadius: Radii.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  submitBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.white,
  },
});
