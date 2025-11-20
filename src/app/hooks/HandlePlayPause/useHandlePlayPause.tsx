import { useState } from "react";

export const useHandlePlayPause = () => {
  const [playingId, setPlayingId] = useState<null | number>(null);

  const handlePlayPause = (id: number) => {
    if (playingId === id) {
      setPlayingId(null);
    } else {
      setPlayingId(id);
    }
  };

  return { handlePlayPause, playingId };
};
