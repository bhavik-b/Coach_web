import moltLogoBlack from '@/assets/svg/molt.svg'
import moltLogoWhite from '@/assets/svg/molt white.svg'
import React from 'react'

interface SplitLayoutProps {
  image: string
  children: React.ReactNode
  rightSection?: React.ReactNode
  imageClassName?: string
  overlayGradient?: string
  hideBottomGradient?: boolean
  showLogo?: boolean
  mobileLogoVariant?: 'black' | 'white'
  imageLogoVariant?: 'black' | 'white'
}

const SplitLayout = ({
  image,
  children,
  className,
  rightSection,
  showImageOnMobile = false,
  imageClassName,
  overlayGradient,
  hideBottomGradient = false,
  showLogo = true,
  mobileLogoVariant = 'black',
  imageLogoVariant = overlayGradient ? 'white' : 'black',
}: SplitLayoutProps & { className?: string; showImageOnMobile?: boolean }) => {
  const mobileLogoSrc = mobileLogoVariant === 'white' ? moltLogoWhite : moltLogoBlack
  const imageLogoSrc = imageLogoVariant === 'white' ? moltLogoWhite : moltLogoBlack

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[60%_40%] font-inter">
      {!!showImageOnMobile && !!showLogo && (
        <div className="w-full bg-white p-4 sm:p-8 md:hidden">
          <div className="flex items-center gap-3">
            <img src={mobileLogoSrc} alt="Molt Logo" width={100} height={100} />
          </div>
        </div>
      )}

      <div className={`${showImageOnMobile ? 'h-[300px] md:block md:h-full order-1' : 'hidden md:block'} relative w-full`}>
        {!!showLogo && (
          <div className="absolute top-0 left-0 z-20 p-6 sm:p-8 hidden md:block">
            <img src={imageLogoSrc} alt="Molt Logo" width={100} height={100} />
          </div>
        )}
        <img src={image} alt="Visual" className={`absolute inset-0 w-full h-full object-cover z-0 ${imageClassName}`} />
        {!!overlayGradient && <div className="absolute inset-0 z-10" style={{ background: overlayGradient }} />}
        {rightSection ? (
          <div
            className="absolute inset-x-0 bottom-0 p-6 sm:p-8 md:p-12 z-20"
            style={!hideBottomGradient ? { background: 'linear-gradient(0deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0) 100%)' } : {}}
          >
            {rightSection}
          </div>
        ) : null}
      </div>

      <div className={`flex flex-col min-h-screen bg-white relative ${showImageOnMobile ? 'order-2' : ''} ${className}`}>
        <div className="flex-1 flex items-center justify-center p-4 sm:p-0">{children}</div>
      </div>
    </div>
  )
}

export default SplitLayout
