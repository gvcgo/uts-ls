import ColorStateList from '../../../../android/content/res/ColorStateList';
import Context from '../../../../android/content/Context';
import ResourceManagerInternal from '../../../../androidx/appcompat/widget/ResourceManagerInternal';
import { Mode } from '../../../../android/graphics/PorterDuff/Mode';
import Class from '../../../../java/lang/Class';
import Drawable from '../../../../android/graphics/drawable/Drawable';
export default interface ResourceManagerHooks {
    getTintListForDrawableRes(param0: Context, param1: number): ColorStateList;
    getTintModeForDrawableRes(param0: number): Mode;
    createDrawableFor(param0: ResourceManagerInternal, param1: Context, param2: number): Drawable;
    tintDrawableUsingColorFilter(param0: Context, param1: number, param2: Drawable): boolean;
    tintDrawable(param0: Context, param1: number, param2: Drawable): boolean;
}
