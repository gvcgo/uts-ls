import ColorStateList from '../../../android/content/res/ColorStateList';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
export default interface TintableImageSourceView {
    setSupportImageTintMode(param0: Mode): void;
    getSupportImageTintList(): ColorStateList;
    setSupportImageTintList(param0: ColorStateList): void;
    getSupportImageTintMode(): Mode;
}
