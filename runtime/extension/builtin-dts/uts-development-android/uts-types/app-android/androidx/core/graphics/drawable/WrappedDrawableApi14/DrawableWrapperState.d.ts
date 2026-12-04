import ColorStateList from '../../../../../android/content/res/ColorStateList';
import ConstantState from '../../../../../android/graphics/drawable/Drawable/ConstantState';
import { Mode } from '../../../../../android/graphics/PorterDuff/Mode';
import Class from '../../../../../java/lang/Class';
import Theme from '../../../../../android/content/res/Resources/Theme';
import Drawable from '../../../../../android/graphics/drawable/Drawable';
import Resources from '../../../../../android/content/res/Resources';
export default class DrawableWrapperState extends ConstantState {
    public static class: Class<DrawableWrapperState>;
    public mTintMode: Mode;
    public mTint: ColorStateList;
    public mChangingConfigurations: number;
    public mDrawableState: ConstantState;
    public constructor(param0: DrawableWrapperState, param1: Resources);
    public newDrawable(param0: Resources, param1: Theme): Drawable;
    public getChangingConfigurations(): number;
    public newDrawable(param0: Resources): Drawable;
    public newDrawable(): Drawable;
    public canConstantState(): boolean;
}
