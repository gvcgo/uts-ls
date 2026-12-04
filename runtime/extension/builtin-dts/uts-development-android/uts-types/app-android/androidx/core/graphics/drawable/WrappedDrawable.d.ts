import Class from '../../../../java/lang/Class';
import Drawable from '../../../../android/graphics/drawable/Drawable';
export default interface WrappedDrawable {
    getWrappedDrawable(): Drawable;
    setWrappedDrawable(param0: Drawable): void;
}
