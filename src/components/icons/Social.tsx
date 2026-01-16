import { FaGithub, FaYoutube, FaTelegram, FaLink } from "react-icons/fa";

type SocialProps = {
  platform: "github" | "youtube" | "telegram" | "website";
  url: string;
  size?: number;
  className?: string;
};

const iconMap = {
  github: FaGithub,
  youtube: FaYoutube,
  telegram: FaTelegram,
  website: FaLink,
};

export default function Social({
  platform,
  url,
  size = 24,
  className = "",
}: SocialProps) {
  const Icon = iconMap[platform];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`text-gray-400 transition-colors duration-300 hover:text-white ${className}`}
      aria-label={`Link to ${platform}`}
    >
      <Icon size={size} />
    </a>
  );
}
