import React from 'react';

interface ThreeDSLayoutProps {
  topScreen: React.ReactNode;
  bottomScreen: React.ReactNode;
}

const ThreeDSLayout: React.FC<ThreeDSLayoutProps> = ({ topScreen, bottomScreen }) => {
  return (
    <div className="three-ds-container">
      <div className="screen top-screen">
        {topScreen}
      </div>
      <div className="hinge"></div>
      <div className="screen bottom-screen">
        {bottomScreen}
      </div>
    </div>
  );
};

export default ThreeDSLayout;
