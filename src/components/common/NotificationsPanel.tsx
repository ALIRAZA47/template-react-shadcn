import { X, Bell, Check, Trash2, MailOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/dashboard/Badge'
import { cn } from '@/utils/cn'

interface Notification {
  id: string
  title: string
  message: string
  time: string
  read: boolean
  type: 'info' | 'success' | 'warning' | 'error'
}

interface NotificationsPanelProps {
  isOpen: boolean
  onClose: () => void
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'New message',
    message: 'Alice Johnson sent you a message',
    time: '5 min ago',
    read: false,
    type: 'info',
  },
  {
    id: '2',
    title: 'Task completed',
    message: 'Your report has been generated successfully',
    time: '1 hour ago',
    read: false,
    type: 'success',
  },
  {
    id: '3',
    title: 'Payment received',
    message: 'You received a payment of $1,250.00',
    time: '2 hours ago',
    read: false,
    type: 'success',
  },
  {
    id: '4',
    title: 'System update',
    message: 'New version available for download',
    time: '3 hours ago',
    read: true,
    type: 'warning',
  },
  {
    id: '5',
    title: 'Meeting reminder',
    message: 'Team standup in 30 minutes',
    time: '4 hours ago',
    read: true,
    type: 'info',
  },
  {
    id: '6',
    title: 'Storage warning',
    message: 'Your storage is 85% full. Consider upgrading',
    time: '5 hours ago',
    read: false,
    type: 'warning',
  },
  {
    id: '7',
    title: 'Failed backup',
    message: 'Automated backup failed. Please retry manually',
    time: '6 hours ago',
    read: false,
    type: 'error',
  },
  {
    id: '8',
    title: 'New team member',
    message: 'Sarah Williams joined your team',
    time: '8 hours ago',
    read: true,
    type: 'info',
  },
  {
    id: '9',
    title: 'Document shared',
    message: 'Mike Chen shared "Q4 Strategy.pdf" with you',
    time: '1 day ago',
    read: true,
    type: 'info',
  },
  {
    id: '10',
    title: 'Security alert',
    message: 'New login detected from Chrome on Windows',
    time: '1 day ago',
    read: false,
    type: 'error',
  },
  {
    id: '11',
    title: 'Project milestone',
    message: 'Project "Website Redesign" reached 75% completion',
    time: '2 days ago',
    read: true,
    type: 'success',
  },
  {
    id: '12',
    title: 'Subscription renewal',
    message: 'Your Pro subscription will renew in 7 days',
    time: '3 days ago',
    read: true,
    type: 'warning',
  },
]

export function NotificationsPanel({ isOpen, onClose }: NotificationsPanelProps) {
  if (!isOpen) return null

  const unreadCount = mockNotifications.filter((n) => !n.read).length

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />

      {/* Notification Card */}
      <div className="fixed top-[4.5rem] right-4 w-[420px] max-h-[600px] bg-card border shadow-2xl rounded-xl z-50 animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden">
        <div className="flex flex-col h-full max-h-[600px]">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-muted/30">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Notifications</h2>
              {unreadCount > 0 && (
                <Badge variant="error" size="sm">
                  {unreadCount}
                </Badge>
              )}
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/20">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-8 text-xs">
                <Check className="h-3 w-3 mr-1" />
                Mark all read
              </Button>
              <Button variant="ghost" size="sm" className="h-8 text-xs text-destructive hover:text-destructive">
                <Trash2 className="h-3 w-3 mr-1" />
                Clear all
              </Button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto">
            {mockNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                <MailOpen className="h-12 w-12 mb-3 text-muted-foreground opacity-50" />
                <p className="text-sm font-medium text-muted-foreground">No notifications</p>
                <p className="text-xs text-muted-foreground mt-1">You're all caught up!</p>
              </div>
            ) : (
              <div className="divide-y">
                {mockNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={cn(
                      'p-3 hover:bg-muted/50 transition-colors cursor-pointer group',
                      !notification.read && 'bg-primary/5'
                    )}
                  >
                    <div className="flex gap-3">
                      <div
                        className={cn(
                          'w-2 h-2 rounded-full mt-1.5 flex-shrink-0',
                          notification.type === 'success' && 'bg-green-500',
                          notification.type === 'warning' && 'bg-yellow-500',
                          notification.type === 'error' && 'bg-red-500',
                          notification.type === 'info' && 'bg-blue-500'
                        )}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-0.5">
                          <p className="font-semibold text-sm leading-tight">{notification.title}</p>
                          {!notification.read && (
                            <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-1 leading-snug">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground/80">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t bg-muted/20">
            <Button variant="ghost" size="sm" className="w-full h-8 text-xs">
              View all notifications
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

