
import React from 'react';
import Lottie from 'lottie-react';
import diverseTeamAnimation from '@/assets/animations/diverse-team-animation.json';

const HeroAnimation: React.FC = () => {
  return (
    <div className="w-full h-full">
      <Lottie 
        animationData={diverseTeamAnimation} 
        loop={true}
        className="w-full h-full"
      />
    </div>
  );
};

export default HeroAnimation;
