import { cn } from '@/lib/utils/utills'
import { ModalProps } from '@/types/components.types'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { ModalHeader } from './ModalHeader'

export const Modal = ({ open, onClose, children, title, className, overlayClassName, bodyClassName, showBackButton = false, showCloseButton = true }: ModalProps) => (
  <DialogPrimitive.Root open={open} onOpenChange={onClose}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className={cn('fixed inset-0 z-[999] bg-black/30 backdrop-blur-[1px]', overlayClassName)} />
      <DialogPrimitive.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-[1000] max-h-[90vh] w-[95vw] max-w-[500px] -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl p-0 overflow-hidden outline-none',
          className,
        )}
        onEscapeKeyDown={() => onClose && onClose()}
        onInteractOutside={(e) => {
          e.preventDefault()
        }}
      >
        <div className="flex flex-col h-full max-h-[90vh]">
          {/* Header */}
          {title ? <ModalHeader title={title} showBackButton={showBackButton} showCloseButton={showCloseButton} onClose={onClose} /> : null}
          {/* Body */}
          <div className={cn('p-4 sm:p-2 overflow-y-auto flex-1 custom-scrollbar', bodyClassName)}>{children}</div>
        </div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
)
