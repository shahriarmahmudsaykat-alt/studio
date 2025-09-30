import { PlaceHolderImages } from './placeholder-images';

const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

if (!heroImage) {
    throw new Error('Hero image not found in placeholder images.');
}

export default heroImage;
