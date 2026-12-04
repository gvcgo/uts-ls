import ColorStateList from '../../../../android/content/res/ColorStateList';
import { Mode } from '../../../../android/graphics/PorterDuff/Mode';
import Class from '../../../../java/lang/Class';
export default interface TintAwareDrawable {
    setTintMode(param0: Mode): void;
    setTint(param0: number): void;
    setTintList(param0: ColorStateList): void;
}
