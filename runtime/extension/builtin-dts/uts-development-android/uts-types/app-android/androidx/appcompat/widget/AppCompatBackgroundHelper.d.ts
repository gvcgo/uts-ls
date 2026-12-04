import ColorStateList from '../../../android/content/res/ColorStateList';
import AttributeSet from '../../../android/util/AttributeSet';
import AppCompatDrawableManager from '../../../androidx/appcompat/widget/AppCompatDrawableManager';
import View from '../../../android/view/View';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
import TintInfo from '../../../androidx/appcompat/widget/TintInfo';
export default class AppCompatBackgroundHelper {
    public static class: Class<AppCompatBackgroundHelper>;
    public constructor(param0: View);
    public onSetBackgroundDrawable(param0: Drawable): void;
    public getSupportBackgroundTintList(): ColorStateList;
    public setInternalBackgroundTint(param0: ColorStateList): void;
    public onSetBackgroundResource(param0: number): void;
    public getSupportBackgroundTintMode(): Mode;
    public loadFromAttributes(param0: AttributeSet, param1: number): void;
    public setSupportBackgroundTintMode(param0: Mode): void;
    public setSupportBackgroundTintList(param0: ColorStateList): void;
    public applySupportBackgroundTint(): void;
}
