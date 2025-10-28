import React, { useEffect } from 'react';
import loadingVideo from '../ASD intro.mp4'; // Ensure the path to your video is correct

const Loader = () => {
  useEffect(() => {
    const videoElement = document.getElementById('loadingVideo');
    videoElement.onended = () => {
      // Handle what happens when the video ends
      console.log('Video has ended.'); // You can replace this with your logic
    };
  }, []);

  return (
     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <video
        id="loadingVideo"
        src={loadingVideo}
        autoPlay
        loop={false} // Set loop to false to play only once
        muted
        className="h-2/4 w-2/4 object-cover" // Adjusted size to 75% of the viewport
        style={{ position: 'relative' }} // Change to relative for better centering
      />
    </div>
  );
};

export default Loader;
