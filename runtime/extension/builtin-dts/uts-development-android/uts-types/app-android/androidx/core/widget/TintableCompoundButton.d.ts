import ColorStateList from '../../../android/content/res/ColorStateList';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
export default interface TintableCompoundButton {
    getSupportButtonTintList(): ColorStateList;
    setSupportButtonTintMode(param0: Mode): void;
    getSupportButtonTintMode(): Mode;
    setSupportButtonTintList(param0: ColorStateList): void;
}
