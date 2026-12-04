import ColorStateList from '../../../android/content/res/ColorStateList';
import AttributeSet from '../../../android/util/AttributeSet';
import CompoundButton from '../../../android/widget/CompoundButton';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
export default class AppCompatCompoundButtonHelper {
    public static class: Class<AppCompatCompoundButtonHelper>;
    public constructor(param0: CompoundButton);
    public getCompoundPaddingLeft(param0: number): number;
    public setSupportButtonTintList(param0: ColorStateList): void;
    public getSupportButtonTintList(): ColorStateList;
    public setSupportButtonTintMode(param0: Mode): void;
    public loadFromAttributes(param0: AttributeSet, param1: number): void;
    public getSupportButtonTintMode(): Mode;
    public onSetButtonDrawable(): void;
    public applyButtonTint(): void;
}
