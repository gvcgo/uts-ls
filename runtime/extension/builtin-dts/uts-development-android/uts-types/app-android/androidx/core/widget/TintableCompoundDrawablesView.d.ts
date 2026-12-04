import ColorStateList from '../../../android/content/res/ColorStateList';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
export default interface TintableCompoundDrawablesView {
    getSupportCompoundDrawablesTintMode(): Mode;
    setSupportCompoundDrawablesTintMode(param0: Mode): void;
    setSupportCompoundDrawablesTintList(param0: ColorStateList): void;
    getSupportCompoundDrawablesTintList(): ColorStateList;
}
