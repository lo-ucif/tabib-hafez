import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Modal,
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

export default function MessagesScreen() {
  const router = useRouter();
  const { threads, createThread } = useApp();
  const [localSearch, setLocalSearch] = useState('');
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [recipientName, setRecipientName] = useState('');

  const filtered = threads.filter(
    (t) =>
      !localSearch.trim() ||
      t.name.includes(localSearch.trim()) ||
      t.preview.includes(localSearch.trim()),
  );

  const handleCreate = () => {
    const name = recipientName.trim() || 'الأستاذ سعيد المعلم';
    const id = createThread(name, 'معلم');
    setRecipientName('');
    setNewChatOpen(false);
    router.push(`/chat/${id}`);
  };

  return (
    <AppBackground>
      <AppHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <PageBanner
          title="المراسلات"
          icon={<FigmaSvg.TabMessagesActive width={22} height={22} />}
        />

        <View style={styles.actionsRow}>
          <Pressable
            style={styles.mailIconBtn}
            onPress={() => setNewChatOpen(true)}>
            <FigmaSvg.IconMail width={18} height={18} />
          </Pressable>

          <Pressable
            style={styles.newChatPill}
            onPress={() => setNewChatOpen(true)}>
            <Text style={styles.newChatText}>+ محادثة جديدة</Text>
          </Pressable>
        </View>

        <View style={styles.searchWrap}>
          <TextInput
            value={localSearch}
            onChangeText={setLocalSearch}
            placeholder="ابحث هنا ..."
            placeholderTextColor={Palette.tealMuted}
            style={styles.searchInput}
            textAlign="right"
          />
          <FigmaSvg.IconSearch width={22} height={22} />
        </View>

        <View style={styles.threadsCard}>
          {filtered.map((thread, idx) => (
            <Pressable
              key={thread.id}
              style={[
                styles.threadRow,
                idx < filtered.length - 1 && styles.threadDivider,
              ]}
              onPress={() => router.push(`/chat/${thread.id}`)}>
              <Text style={styles.roleText}>{thread.role}</Text>

              <View style={styles.threadBody}>
                <Text style={styles.threadName}>{thread.name}</Text>
                <Text style={styles.threadPreview} numberOfLines={1}>
                  {thread.preview}
                </Text>
              </View>

              <View style={styles.avatarCircle}>
                <Text style={styles.avatarLetter}>{thread.avatarLetter}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <Modal
        visible={newChatOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setNewChatOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>محادثة جديدة</Text>
            <TextInput
              value={recipientName}
              onChangeText={setRecipientName}
              placeholder="اسم المعلم أو المشرف..."
              placeholderTextColor={Palette.mutedText}
              style={styles.modalInput}
              textAlign="right"
            />
            <View style={styles.modalBtns}>
              <Pressable
                style={styles.modalCancel}
                onPress={() => setNewChatOpen(false)}>
                <Text style={styles.modalCancelText}>إلغاء</Text>
              </Pressable>
              <Pressable style={styles.modalConfirm} onPress={handleCreate}>
                <Text style={styles.modalConfirmText}>بدء المحادثة</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 10,
    paddingTop: 14,
    paddingBottom: 110,
    gap: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mailIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Palette.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  newChatPill: {
    backgroundColor: Palette.navy,
    borderRadius: Radii.xl,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  newChatText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Palette.white,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Palette.teal,
    paddingHorizontal: 14,
    height: 44,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: FontFamily.light,
    fontSize: 14,
    color: Palette.navy,
  },
  threadsCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingHorizontal: 14,
    paddingVertical: 8,
    ...Shadows.card,
  },
  threadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  threadDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Palette.borderLight,
  },
  roleText: {
    fontFamily: FontFamily.regular,
    fontSize: 11,
    color: Palette.teal,
    minWidth: 46,
  },
  threadBody: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 2,
  },
  threadName: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.navy,
  },
  threadPreview: {
    fontFamily: FontFamily.regular,
    fontSize: 11,
    color: Palette.teal,
  },
  avatarCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Palette.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontFamily: FontFamily.bold,
    fontSize: 18,
    color: Palette.white,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Palette.overlayDark,
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: 20,
    gap: 14,
  },
  modalTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.navy,
    textAlign: 'center',
  },
  modalInput: {
    borderWidth: 1,
    borderColor: Palette.teal,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    height: 44,
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Palette.navy,
  },
  modalBtns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  modalCancel: {
    flex: 1,
    borderWidth: 1,
    borderColor: Palette.borderLight,
    borderRadius: Radii.md,
    paddingVertical: 10,
    alignItems: 'center',
  },
  modalCancelText: {
    fontFamily: FontFamily.semiBold,
    color: Palette.slate,
  },
  modalConfirm: {
    flex: 1,
    backgroundColor: Palette.teal,
    borderRadius: Radii.md,
    paddingVertical: 10,
    alignItems: 'center',
  },
  modalConfirmText: {
    fontFamily: FontFamily.semiBold,
    color: Palette.white,
  },
});
