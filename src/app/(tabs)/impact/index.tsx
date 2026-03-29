import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import axios from 'axios';

const API_BASE = 'http://localhost:8080';

// ─── Types ──────────────────────────────────────────────────
type UserProfile = {
  name: string;
  tier: string;
  tierColor: string;
  percentile: string;
  availablePoints: number;
  lifetimePoints: number;
  nextTier: string;
  nextTierThreshold: number;
  pointsToNextTier: number;
  buildingPercentile: number;
};

type Badge = {
  id: string;
  icon: string;
  name: string;
  progress: string;
  earned: boolean;
};

type RecentAction = {
  id: string;
  title: string;
  time: string;
  points: number;
  icon: string;
};

// ─── Icon Mapping (backend string key → emoji) ─────────────
const ICON_MAP: Record<string, string> = {
  fire: '🔥',
  bottle: '🧴',
  clothing: '👕',
  graduation: '🎓',
  bike: '🚲',
  salad: '🥗',
  recycle: '♻️',
  coffee: '☕',
};

function toEmoji(icon: string): string {
  return ICON_MAP[icon] || icon;
}

// ─── API Functions ──────────────────────────────────────────
async function fetchUserProfile(): Promise<UserProfile> {
  const res = await axios.get(`${API_BASE}/users/me`, {
    withCredentials: true,
    timeout: 10000,
  });
  return res.data;
}

async function fetchBadges(): Promise<Badge[]> {
  const res = await axios.get(`${API_BASE}/users/me/badges`, {
    withCredentials: true,
    timeout: 10000,
  });
  return res.data;
}

async function fetchRecentActions(): Promise<RecentAction[]> {
  const res = await axios.get(`${API_BASE}/users/me/actions`, {
    withCredentials: true,
    timeout: 10000,
  });
  return res.data;
}

// ─── Colors ──────────────────────────────────────────────────
const C = {
  primary: '#6C5CE7',
  primaryLight: '#EAE6FD',
  accent: '#FF6B35',
  gold: '#EF9F27',
  goldLight: '#FFF3DB',
  success: '#1D9E75',
  successLight: '#E1F5EE',
  danger: '#E24B4A',
  bg: '#F8F7FC',
  card: '#FFFFFF',
  text: '#1A1A2E',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  border: '#F0EEF6',
  progressTrack: '#E8E6F0',
};

// ─── Tier color mapping ─────────────────────────────────────
const TIER_COLORS: Record<string, { bg: string; text: string }> = {
  Silver: { bg: '#F0F0F0', text: '#6B6B6B' },
  Gold: { bg: '#FFF3DB', text: '#96690F' },
  Diamond: { bg: '#E8F4FD', text: '#1A6FA0' },
  Platinum: { bg: '#F3E8FD', text: '#6C3FA0' },
};

// ─── Sub-Components ──────────────────────────────────────────

function ProfileBanner({ user }: { user: UserProfile }) {
  const tierStyle = TIER_COLORS[user.tier] || TIER_COLORS.Gold;
  return (
    <View style={styles.profileBanner}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>🌍</Text>
        </View>
        <View style={styles.tierDot}>
          <Text style={{ fontSize: 10 }}>🏅</Text>
        </View>
      </View>
      <View style={styles.profileInfo}>
        <Text style={styles.profileName}>{user.name}</Text>
        <View style={styles.profileMeta}>
          <View style={[styles.tierBadge, { backgroundColor: tierStyle.bg }]}>
            <Text style={[styles.tierBadgeText, { color: tierStyle.text }]}>
              {user.tier} Tier
            </Text>
          </View>
          <Text style={styles.percentileText}>{user.percentile}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.verifyButton}>
        <Text style={styles.verifyButtonText}>Verify Now</Text>
      </TouchableOpacity>
    </View>
  );
}

function PointsCard({ user }: { user: UserProfile }) {
  return (
    <View style={styles.pointsCard}>
      <View>
        <Text style={styles.pointsLabel}>AVAILABLE ECO-POINTS</Text>
        <View style={styles.pointsRow}>
          <Text style={styles.pointsValue}>
            {user.availablePoints.toLocaleString()}
          </Text>
          <Text style={styles.pointsTrophy}> 🏆</Text>
        </View>
      </View>
      <View style={styles.lifetimeBox}>
        <Text style={styles.lifetimeLabel}>LIFETIME</Text>
        <Text style={styles.lifetimeValue}>
          {user.lifetimePoints >= 1000
            ? (user.lifetimePoints / 1000).toFixed(1) + 'k'
            : user.lifetimePoints}
        </Text>
      </View>
    </View>
  );
}

function SectionHeader({
  title,
  icon,
  linkText,
  onLinkPress,
}: {
  title: string;
  icon?: string;
  linkText?: string;
  onLinkPress?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitleRow}>
        {icon && <Text style={styles.sectionIcon}>{icon}</Text>}
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {linkText && (
        <TouchableOpacity onPress={onLinkPress}>
          <Text style={styles.sectionLink}>{linkText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

function BadgeCard({ badge }: { badge: Badge }) {
  return (
    <View style={[styles.badgeCard, !badge.earned && styles.badgeCardLocked]}>
      <Text style={styles.badgeIcon}>{toEmoji(badge.icon)}</Text>
      {!badge.earned && <Text style={styles.badgeLock}>🔒</Text>}
      <Text style={styles.badgeName}>{badge.name}</Text>
      <Text style={styles.badgeProgress}>{badge.progress}</Text>
      {badge.earned && <Text style={styles.badgeCheck}>✅</Text>}
    </View>
  );
}

function TierProgressCard({ user }: { user: UserProfile }) {
  const progress =
    ((user.nextTierThreshold - user.pointsToNextTier) / user.nextTierThreshold) *
    100;

  return (
    <View style={styles.tierCard}>
      <View style={styles.tierCardHeader}>
        <Text style={styles.tierCardTitle}>Road to {user.nextTier}</Text>
        <Text style={styles.tierCardPoints}>
          {user.pointsToNextTier.toLocaleString()} pts left
        </Text>
      </View>
      <Text style={styles.tierCardSubtitle}>
        You're outpacing {user.buildingPercentile}% of the Science building!
      </Text>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>
      <View style={styles.tierLabels}>
        <Text style={[styles.tierLabelText, { color: C.gold }]}>
          {user.tier.toUpperCase()}
        </Text>
        <Text style={[styles.tierLabelText, { color: C.primary }]}>
          {user.nextTier.toUpperCase()}
        </Text>
      </View>
    </View>
  );
}

function ActionItem({ item }: { item: RecentAction }) {
  return (
    <View style={styles.actionItem}>
      <View style={styles.actionIconContainer}>
        <Text style={styles.actionIcon}>{toEmoji(item.icon)}</Text>
      </View>
      <View style={styles.actionInfo}>
        <Text style={styles.actionTitle}>{item.title}</Text>
        <Text style={styles.actionTime}>{item.time}</Text>
      </View>
      <Text style={styles.actionPoints}>+{item.points} pts</Text>
    </View>
  );
}

// ─── Main Screen ─────────────────────────────────────────────

export default function ImpactScreen() {
  const router = useRouter();

  const [user, setUser] = useState<UserProfile | null>(null);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [actions, setActions] = useState<RecentAction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const [userRes, badgesRes, actionsRes] = await Promise.all([
        fetchUserProfile(),
        fetchBadges(),
        fetchRecentActions(),
      ]);
      setUser(userRes);
      setBadges(badgesRes);
      setActions(actionsRes);
    } catch (err: any) {
      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        'Failed to load data';
      setError(typeof msg === 'string' ? msg : JSON.stringify(msg));
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={[styles.screen, styles.centered]}>
        <ActivityIndicator size="large" color={C.primary} />
        <Text style={styles.loadingText}>Loading your impact...</Text>
      </View>
    );
  }

  if (error || !user) {
    return (
      <View style={[styles.screen, styles.centered]}>
        <Text style={styles.errorEmoji}>😕</Text>
        <Text style={styles.errorTitle}>Couldn't load data</Text>
        <Text style={styles.errorMsg}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadData}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerIcon}>⚡</Text>
          <Text style={styles.headerTitle}>Impact Dashboard</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/impact/settings')}>
          <Text style={styles.headerAction}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile */}
        <ProfileBanner user={user} />

        {/* Points */}
        <PointsCard user={user} />

        {/* Badges */}
        <SectionHeader title="Your Badges" icon="🏅" linkText="View All" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.badgeScroll}
        >
          {badges.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} />
          ))}
        </ScrollView>

        {/* Tier Progress */}
        <TierProgressCard user={user} />

        {/* Recent Actions */}
        <SectionHeader title="Recent Actions" icon="🕐" linkText="View All" />
        <View style={styles.actionsCard}>
          {actions.map((action, index) => (
            <React.Fragment key={action.id}>
              <ActionItem item={action} />
              {index < actions.length - 1 && (
                <View style={styles.actionDivider} />
              )}
            </React.Fragment>
          ))}
          {actions.length === 0 && (
            <View style={styles.emptyActions}>
              <Text style={styles.emptyActionsText}>
                No recent actions yet. Start scanning!
              </Text>
            </View>
          )}
        </View>

        {/* Bottom spacer for tab bar */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

// ─── Styles ──────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: C.bg,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },

  // Loading & Error states
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: C.textSecondary,
  },
  errorEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: C.text,
    marginBottom: 8,
  },
  errorMsg: {
    fontSize: 14,
    color: C.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: C.primary,
    borderRadius: 12,
    paddingHorizontal: 28,
    paddingVertical: 12,
  },
  retryButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
    backgroundColor: C.card,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerIcon: {
    fontSize: 22,
    backgroundColor: C.text,
    color: '#fff',
    width: 36,
    height: 36,
    borderRadius: 18,
    textAlign: 'center',
    lineHeight: 36,
    overflow: 'hidden',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: C.text,
  },
  headerAction: {
    fontSize: 22,
  },

  // Scroll
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },

  // Profile Banner
  profileBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: C.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 28,
  },
  tierDot: {
    position: 'absolute',
    bottom: -2,
    left: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: C.card,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: C.gold,
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: C.text,
  },
  profileMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tierBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  tierBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  percentileText: {
    fontSize: 12,
    color: C.textSecondary,
  },
  verifyButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: C.primary,
  },
  verifyButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: C.primary,
  },

  // Points Card
  pointsCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: C.primaryLight,
    borderRadius: 16,
    padding: 20,
  },
  pointsLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: C.primary,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  pointsValue: {
    fontSize: 40,
    fontWeight: '800',
    color: C.text,
  },
  pointsTrophy: {
    fontSize: 28,
  },
  lifetimeBox: {
    alignItems: 'flex-end',
  },
  lifetimeLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: C.textSecondary,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  lifetimeValue: {
    fontSize: 22,
    fontWeight: '700',
    color: C.text,
  },

  // Section Header
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionIcon: {
    fontSize: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: C.text,
  },
  sectionLink: {
    fontSize: 14,
    fontWeight: '600',
    color: C.primary,
  },

  // Badges
  badgeScroll: {
    gap: 12,
    paddingRight: 4,
  },
  badgeCard: {
    width: 104,
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    gap: 6,
  },
  badgeCardLocked: {
    opacity: 0.4,
  },
  badgeIcon: {
    fontSize: 28,
  },
  badgeLock: {
    fontSize: 12,
    position: 'absolute',
    top: 8,
    right: 8,
  },
  badgeName: {
    fontSize: 12,
    fontWeight: '700',
    color: C.text,
    textAlign: 'center',
  },
  badgeProgress: {
    fontSize: 11,
    color: C.textSecondary,
    textAlign: 'center',
  },
  badgeCheck: {
    fontSize: 12,
  },

  // Tier Progress
  tierCard: {
    backgroundColor: '#FFF7ED',
    borderRadius: 16,
    padding: 20,
    gap: 10,
  },
  tierCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tierCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: C.text,
  },
  tierCardPoints: {
    fontSize: 14,
    fontWeight: '700',
    color: C.accent,
  },
  tierCardSubtitle: {
    fontSize: 13,
    color: C.textSecondary,
  },
  progressTrack: {
    height: 10,
    backgroundColor: C.progressTrack,
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: C.primary,
    borderRadius: 5,
  },
  tierLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tierLabelText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // Recent Actions
  actionsCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 4,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  actionIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: C.bg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 22,
  },
  actionInfo: {
    flex: 1,
    gap: 2,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: C.text,
  },
  actionTime: {
    fontSize: 12,
    color: C.textTertiary,
  },
  actionPoints: {
    fontSize: 14,
    fontWeight: '700',
    color: C.success,
  },
  actionDivider: {
    height: 1,
    backgroundColor: C.border,
    marginHorizontal: 14,
  },
  emptyActions: {
    padding: 24,
    alignItems: 'center',
  },
  emptyActionsText: {
    fontSize: 14,
    color: C.textTertiary,
  },
});
