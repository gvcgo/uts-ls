import Class from '../../../../../java/lang/Class';
import Drawable from '../../../../../android/graphics/drawable/Drawable';
import DrawableTarget from '../../../../../com/taobao/weex/adapter/IDrawableLoader/DrawableTarget';
export default interface StaticTarget extends DrawableTarget {
    setDrawable(param0: Drawable, param1: boolean): void;
}
