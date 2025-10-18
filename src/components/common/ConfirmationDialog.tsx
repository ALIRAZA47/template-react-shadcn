import { useConfirmationStore } from '@/store/confirmationStore'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export function ConfirmationDialog() {
  const { isOpen, options, handleConfirm, handleCancel } =
    useConfirmationStore()

  if (!isOpen || !options) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
      <Card className="max-w-md w-full p-6 space-y-4 animate-in zoom-in-95">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">
            {options.title}
          </h2>
          <p className="text-muted-foreground">{options.message}</p>
        </div>

        <div className="flex gap-2 justify-end">
          <Button onClick={handleCancel} variant="outline">
            {options.cancelText || 'Cancel'}
          </Button>
          <Button
            onClick={handleConfirm}
            variant={options.variant === 'destructive' ? 'destructive' : 'default'}
          >
            {options.confirmText || 'Confirm'}
          </Button>
        </div>
      </Card>
    </div>
  )
}

