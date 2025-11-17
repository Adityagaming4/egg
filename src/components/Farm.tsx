import MovingChicken from "./MovingChicken";
import { useGameStore } from '../store/gameStore';
import chickSprite from "../assets/chick_walk.png";
import teenSprite from "../assets/teen_walk.png";
import adultSprite from "../assets/adult_walk.png";
import grassSprite from "../assets/grass.png";

export default function Farm() {
  const { chicken } = useGameStore();

  const getSprite = () => {
    switch (chicken.stage) {
      case 'baby':
        return chickSprite;
      case 'teen':
        return teenSprite;
      case 'adult':
        return adultSprite;
      default:
        return chickSprite; // Default to baby chick
    }
  };

  return (
    <div
      style={{
        width: "420px",
        height: "220px",
        border: "6px solid #654321",
        borderRadius: "20px",
        position: "relative",
        overflow: "hidden",
        margin: "0 auto",
        backgroundImage: `url(${grassSprite})`,
        backgroundSize: "192px 48px", // 4 frames * 48px width
        animation: "grassWave 15s steps(4) infinite"
      }}
    >
      <MovingChicken sprite={getSprite()} />
    </div>
  );
}
