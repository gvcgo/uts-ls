import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default interface ImageGetter {
    getDrawable(param0: string): Drawable;
}
