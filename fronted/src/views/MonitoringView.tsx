import React from 'react';
import UnifiedRiskConsoleView from './UnifiedRiskConsoleView';

export const MonitoringView: React.FC<{ focusEventId?: string | null }> = ({ focusEventId }) => {
  return (
    <UnifiedRiskConsoleView
      title="实时监测与预警大屏"
      subtitle="全球预警、地图定位、处置进度同步呈现。"
      accentLabel="统一控制台"
      focusEventId={focusEventId}
    />
  );
};
