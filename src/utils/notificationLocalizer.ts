import { UserNotification } from '@/hooks/useNotifications';

type TranslateFunction = (key: string) => string;

interface LocalizedNotification {
  title: string;
  description: string | null;
}

/**
 * Returns localized title and description for a notification based on its type.
 * Falls back to database values if no localization is available for the type.
 */
export function getLocalizedNotification(
  notification: UserNotification,
  t: TranslateFunction
): LocalizedNotification {
  const { type, title, description, metadata } = notification;
  
  switch (type) {
    case 'new_message': {
      // Extract sender name from metadata or description
      const senderName = (metadata?.sender_name as string) || 
                         description?.split(':')[0] || 
                         '';
      return {
        title: t('notifications.newMessage'),
        description: senderName 
          ? `${t('notifications.newMessageFrom')} ${senderName}`
          : t('notifications.newMessageDesc')
      };
    }
      
    case 'mentor_reply': {
      // Extract mentor name from description like "Mathew odpowiedział/a na Twoją wiadomość"
      const mentorName = description?.split(' odpowiedział')[0] || 
                         description?.split(' replied')[0] ||
                         description?.split(' ответил')[0] ||
                         description?.split(' відповів')[0] ||
                         (metadata?.mentor_name as string) ||
                         'Mentor';
      return {
        title: t('notifications.mentorReply'),
        description: `${mentorName} ${t('notifications.mentorReplyAction')}`
      };
    }
      
    case 'content_approved': {
      const contentTitle = extractContentTitle(title);
      return {
        title: contentTitle 
          ? `${t('notifications.contentApprovedTitle')}: "${contentTitle}"`
          : t('notifications.contentApprovedTitle'),
        description: t('notifications.contentApprovedDesc')
      };
    }
      
    case 'content_rejected': {
      const contentTitle = extractContentTitle(title);
      return {
        title: contentTitle 
          ? `${t('notifications.contentRejectedTitle')}: "${contentTitle}"`
          : t('notifications.contentRejectedTitle'),
        description: description || t('notifications.contentRejectedDesc')
      };
    }
      
    case 'content_published': {
      const authorName = (metadata?.author_name as string) || description?.split(' opublikował')[0];
      return {
        title: authorName 
          ? `${authorName} ${t('notifications.contentPublishedAction') || 'opublikował nową treść'}`
          : t('notifications.contentPublishedTitle') || title,
        description: description
      };
    }
      
    case 'badge_earned': {
      const badgeName = (metadata?.badge_name_pl as string) || extractBadgeName(title);
      return {
        title: badgeName 
          ? `${t('notifications.badgeEarned')}: ${badgeName}`
          : t('notifications.badgeEarned'),
        description: description
      };
    }
      
    case 'points_earned':
      return {
        title: t('notifications.pointsEarned'),
        description: t('notifications.pointsEarnedDesc')
      };
      
    case 'system':
      return {
        title: t('notifications.systemMessage'),
        description: description
      };
      
    case 'booking_new':
      return {
        title: t('notifications.bookingNew'),
        description: t('notifications.bookingNewDesc')
      };
      
    case 'booking_confirmed':
      return {
        title: t('notifications.bookingConfirmed'),
        description: t('notifications.bookingConfirmedDesc')
      };
      
    case 'booking_cancelled':
      return {
        title: t('notifications.bookingCancelled'),
        description: t('notifications.bookingCancelledDesc')
      };
      
    case 'booking_completed':
      return {
        title: t('notifications.bookingCompleted'),
        description: t('notifications.bookingCompletedDesc')
      };
      
    case 'user_blocked': {
      const blockerName = (metadata?.blocker_name as string) || '';
      return {
        title: t('notifications.userBlocked'),
        description: blockerName
          ? t('notifications.userBlockedConversation').replace('{name}', blockerName)
          : t('notifications.userBlockedDesc')
      };
    }
      
    case 'block_expired':
      return {
        title: t('notifications.blockExpired'),
        description: t('notifications.blockExpiredDesc')
      };
      
    case 'high_priority_report':
      return {
        title: t('notifications.highPriorityReport'),
        description: t('notifications.highPriorityReportDesc')
      };
      
    case 'message':
      return {
        title: t('notifications.broadcastMessage'),
        description: description
      };
      
    case 'reading':
      return {
        title: title,
        description: description
      };
      
    case 'bug_report':
    case 'bug_report_submitted':
      return {
        title: t('notifications.bugReportSubmitted'),
        description: t('notifications.bugReportSubmittedDesc')
      };
      
    case 'bug_report_resolved':
      return {
        title: t('notifications.bugReportResolved'),
        description: description || t('notifications.bugReportResolvedDesc')
      };
      
    case 'bug_report_status': {
      const statusKey = (metadata?.status as string) || 'reviewing';
      const statusMap: Record<string, string> = {
        'new': t('notifications.bugStatusNew'),
        'reviewing': t('notifications.bugStatusReviewing'),
        'resolved': t('notifications.bugStatusResolved'),
        'closed': t('notifications.bugStatusClosed')
      };
      return {
        title: t('notifications.bugReportStatusChanged'),
        description: statusMap[statusKey] || description
      };
    }
      
    default:
      // Fallback to database values
      return { title, description };
  }
}

/**
 * Extract content title from notification title like "Treść zatwierdzona: \"Title\""
 */
function extractContentTitle(title: string): string | null {
  const match = title.match(/[":]\s*"?([^"]+)"?\s*$/);
  return match ? match[1] : null;
}

/**
 * Extract badge name from notification title like "Nowa odznaka: Badge Name"
 */
function extractBadgeName(title: string): string | null {
  const match = title.match(/:\s*(.+)$/);
  return match ? match[1] : null;
}
