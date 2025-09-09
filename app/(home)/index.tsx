export const navigationOptions = {
  headerShown: false,
};

import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo'
import { Link } from 'expo-router'
import { 
  Text, 
  View, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity,
  Image,
  StatusBar
} from 'react-native'
import { SignOutButton } from '../../components/SignOutButton'
import Icon from '../../assets/icons'

export default function Page() {
  const { user } = useUser()

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <SignedIn>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.userInfo}>
              <View style={styles.avatarContainer}>
                <Image 
                  source={{ uri: user?.imageUrl || '../../assets/images/defaultUser.png' }} 
                  style={styles.avatar}
                  defaultSource={require('../../assets/images/defaultUser.png')}
                />
              </View>
              <View style={styles.userDetails}>
                <Text style={styles.welcomeText}>Welcome back!</Text>
                <Text style={styles.userName}>
                  {user?.firstName || user?.emailAddresses[0].emailAddress}
                </Text>
                <Text style={styles.userEmail}>
                  {user?.emailAddresses[0].emailAddress}
                </Text>
              </View>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity style={styles.actionCard}>
                <View style={[styles.actionIcon, { backgroundColor: '#3B82F6' }]}>
                  <Icon name="book" size={24} color="#FFFFFF" />
                </View>
                <Text style={styles.actionTitle}>My Courses</Text>
                <Text style={styles.actionSubtitle}>Continue learning</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionCard}>
                <View style={[styles.actionIcon, { backgroundColor: '#10B981' }]}>
                  <Icon name="search" size={24} color="#FFFFFF" />
                </View>
                <Text style={styles.actionTitle}>Explore</Text>
                <Text style={styles.actionSubtitle}>Find new courses</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionCard}>
                <View style={[styles.actionIcon, { backgroundColor: '#F59E0B' }]}>
                  <Icon name="heart" size={24} color="#FFFFFF" />
                </View>
                <Text style={styles.actionTitle}>Favorites</Text>
                <Text style={styles.actionSubtitle}>Saved content</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionCard}>
                <View style={[styles.actionIcon, { backgroundColor: '#EF4444' }]}>
                  <Icon name="user" size={24} color="#FFFFFF" />
                </View>
                <Text style={styles.actionTitle}>Profile</Text>
                <Text style={styles.actionSubtitle}>Manage account</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Recent Activity */}
          <View style={styles.recentActivity}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <View style={styles.activityCard}>
              <View style={styles.activityItem}>
                <View style={styles.activityIcon}>
                  <Icon name="read" size={20} color="#3B82F6" />
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityTitle}>Welcome to Eduku!</Text>
                  <Text style={styles.activitySubtitle}>Start your learning journey</Text>
                  <Text style={styles.activityTime}>Just now</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Sign Out Button */}
          <View style={styles.signOutContainer}>
            <SignOutButton />
          </View>
        </SignedIn>

        <SignedOut>
          {/* Welcome Screen for Signed Out Users */}
          <View style={styles.welcomeContainer}>
            <View style={styles.welcomeHeader}>
              <View style={styles.logoContainer}>
                <Icon name="book" size={48} color="#3B82F6" />
              </View>
              <Text style={styles.welcomeTitle}>Welcome to Eduku</Text>
              <Text style={styles.welcomeSubtitle}>
                Your learning journey starts here. Sign in to access your courses and continue learning.
              </Text>
            </View>

            <View style={styles.authButtons}>
              <Link href="/(auth)/sign-in" asChild>
                <TouchableOpacity style={styles.signInButton}>
                  <Text style={styles.signInButtonText}>Sign In</Text>
                </TouchableOpacity>
              </Link>
              
              <Link href="/(auth)/sign-up" asChild>
                <TouchableOpacity style={styles.signUpButton}>
                  <Text style={styles.signUpButtonText}>Create Account</Text>
                </TouchableOpacity>
              </Link>
            </View>

            <View style={styles.features}>
              <Text style={styles.featuresTitle}>Why choose Eduku?</Text>
              <View style={styles.featureList}>
                <View style={styles.featureItem}>
                  <Icon name="book" size={20} color="#10B981" />
                  <Text style={styles.featureText}>Interactive courses</Text>
                </View>
                <View style={styles.featureItem}>
                  <Icon name="user" size={20} color="#10B981" />
                  <Text style={styles.featureText}>Expert instructors</Text>
                </View>
                <View style={styles.featureItem}>
                  <Icon name="heart" size={20} color="#10B981" />
                  <Text style={styles.featureText}>Personalized learning</Text>
                </View>
              </View>
            </View>
          </View>
        </SignedOut>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 32,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E5E7EB',
  },
  userDetails: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#6B7280',
  },
  quickActions: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  recentActivity: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EBF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  activitySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  signOutContainer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  welcomeContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
    justifyContent: 'center',
  },
  welcomeHeader: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EBF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  authButtons: {
    marginBottom: 48,
  },
  signInButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#3B82F6',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  signInButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  signUpButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  signUpButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3B82F6',
  },
  features: {
    alignItems: 'center',
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 20,
  },
  featureList: {
    alignItems: 'flex-start',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 12,
  },
})