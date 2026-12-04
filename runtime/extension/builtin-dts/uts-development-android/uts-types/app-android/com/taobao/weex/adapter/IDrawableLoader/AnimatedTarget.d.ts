import Class from '../../../../../java/lang/Class';
import Drawable from '../../../../../android/graphics/drawable/Drawable';
import DrawableTarget from '../../../../../com/taobao/weex/adapter/IDrawableLoader/DrawableTarget';
export default interface AnimatedTarget extends DrawableTarget {
    setAnimatedDrawable(param0: Drawable): void;
}
