import { RatingBadge } from './MediaRating.styled';
import { FaStar } from 'react-icons/fa';

const MediaRating = ({ rating }) => {
  if (!rating) return null;
  return (
    <RatingBadge>
      <FaStar className="star-icon" aria-hidden="true" />
      <span>{rating.toFixed(1)}</span>
    </RatingBadge>
  );
};
export { MediaRating };
