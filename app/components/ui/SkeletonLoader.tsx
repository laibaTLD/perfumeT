import React from 'react';
import { cn } from '@/app/lib/utils';
import { useThemeColors } from '@/app/hooks/useTheme';

interface SkeletonLoaderProps {
  className?: string;
  lines?: number;
  height?: string;
  variant?: 'text' | 'rectangular' | 'circular';
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  className,
  lines = 1,
  height = 'h-4',
  variant = 'text'
}) => {
  const themeColors = useThemeColors();
  if (variant === 'circular') {
    return (
      <div className={cn('animate-pulse rounded-full', className)} style={{ backgroundColor: `${themeColors.mainText}10` }}>
        <div className="w-10 h-10 rounded-full" style={{ backgroundColor: `${themeColors.mainText}20` }}></div>
      </div>
    );
  }

  if (variant === 'rectangular') {
    return (
      <div className={cn('animate-pulse rounded', className, height)} style={{ backgroundColor: `${themeColors.mainText}10` }}>
        <div className={cn('w-full h-full rounded', height)} style={{ backgroundColor: `${themeColors.mainText}20` }}></div>
      </div>
    );
  }

  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={cn(
            'animate-pulse rounded',
            height,
            index === lines - 1 && lines > 1 ? 'w-3/4' : 'w-full'
          )}
          style={{ backgroundColor: `${themeColors.mainText}10` }}
        >
          <div className={cn('w-full h-full rounded', height)} style={{ backgroundColor: `${themeColors.mainText}20` }}></div>
        </div>
      ))}
    </div>
  );
};

export const PageLoader: React.FC = () => {
  const themeColors = useThemeColors();
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: themeColors.pageBackground }}>
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: themeColors.primaryButton }}></div>
      </div>
    </div>
  );
};

export const CardLoader: React.FC<{ className?: string }> = ({ className }) => {
  const themeColors = useThemeColors();
  return (
    <div className={cn('p-6 rounded-lg shadow-sm border', className)} style={{ backgroundColor: themeColors.cardBackground, borderColor: `${themeColors.mainText}10` }}>
      <SkeletonLoader variant="rectangular" height="h-6" className="mb-4 w-3/4" />
      <SkeletonLoader lines={3} className="mb-4" />
      <SkeletonLoader variant="rectangular" height="h-10" className="w-1/3" />
    </div>
  );
};
