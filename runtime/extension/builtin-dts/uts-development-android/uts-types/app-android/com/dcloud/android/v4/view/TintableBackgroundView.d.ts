import ColorStateList from '../../../../../android/content/res/ColorStateList';
import { Mode } from '../../../../../android/graphics/PorterDuff/Mode';
import Class from '../../../../../java/lang/Class';
export default interface TintableBackgroundView {
    getSupportBackgroundTintList(): ColorStateList;
    getSupportBackgroundTintMode(): Mode;
    setSupportBackgroundTintMode(param0: Mode): void;
    setSupportBackgroundTintList(param0: ColorStateList): void;
}
