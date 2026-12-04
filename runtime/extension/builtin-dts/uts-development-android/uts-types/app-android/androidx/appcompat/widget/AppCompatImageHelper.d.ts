import ColorStateList from '../../../android/content/res/ColorStateList';
import AttributeSet from '../../../android/util/AttributeSet';
import ImageView from '../../../android/widget/ImageView';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
import TintInfo from '../../../androidx/appcompat/widget/TintInfo';
export default class AppCompatImageHelper {
    public static class: Class<AppCompatImageHelper>;
    public constructor(param0: ImageView);
    public setInternalImageTint(param0: ColorStateList): void;
    public setSupportImageTintMode(param0: Mode): void;
    public getSupportImageTintList(): ColorStateList;
    public setImageResource(param0: number): void;
    public getSupportImageTintMode(): Mode;
    public hasOverlappingRendering(): boolean;
    public loadFromAttributes(param0: AttributeSet, param1: number): void;
    public setSupportImageTintList(param0: ColorStateList): void;
    public applySupportImageTint(): void;
}
