
import React, { useEffect } from 'react';

type AdType = 'display' | 'in-feed' | 'in-article' | 'multiplex';

interface AdComponentProps {
  type: AdType;
  className?: string;
}

const AD_CONFIG = {
  CLIENT: 'ca-pub-7319571442803247',
  SLOTS: {
    'display': '9951475156',
    'in-feed': '4081051430',
    'in-article': '7828724753',
    'multiplex': '1366408124'
  }
};

const AdComponent: React.FC<AdComponentProps> = ({ type, className = "" }) => {
  useEffect(() => {
    try {
      const ads = ((window as any).adsbygoogle = (window as any).adsbygoogle || []);
      // Check if we are potentially over-pushing (simple heuristic)
      // Note: AdSense doesn't provide a clean API to check individual slot status before push
      // So we rely on catching the specific "TagError"
      ads.push({});
    } catch (e: any) {
      // Ignore the specific error regarding already filled slots (common in React Strict Mode)
      if (e.message && e.message.includes("All 'ins' elements in the DOM with class=adsbygoogle already have ads")) {
        return; 
      }
      console.warn("AdSense push failed:", e);
    }
  }, [type]);

  const slot = AD_CONFIG.SLOTS[type];

  const renderAd = () => {
    switch (type) {
      case 'in-feed':
        return (
          <ins className="adsbygoogle"
               style={{ display: 'block' }}
               data-ad-format="fluid"
               data-ad-layout-key="-fb+5w+4e-db+86"
               data-ad-client={AD_CONFIG.CLIENT}
               data-ad-slot={slot}></ins>
        );
      case 'in-article':
        return (
          <ins className="adsbygoogle"
               style={{ display: 'block', textAlign: 'center' }}
               data-ad-layout="in-article"
               data-ad-format="fluid"
               data-ad-client={AD_CONFIG.CLIENT}
               data-ad-slot={slot}></ins>
        );
      case 'multiplex':
        return (
          <ins className="adsbygoogle"
               style={{ display: 'block' }}
               data-ad-format="autorelaxed"
               data-ad-client={AD_CONFIG.CLIENT}
               data-ad-slot={slot}></ins>
        );
      case 'display':
      default:
        return (
          <ins className="adsbygoogle"
               style={{ display: 'block' }}
               data-ad-client={AD_CONFIG.CLIENT}
               data-ad-slot={slot}
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
        );
    }
  };

  return (
    <div className={`ad-container w-full ${className}`}>
      {renderAd()}
    </div>
  );
};

export default AdComponent;
