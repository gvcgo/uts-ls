import ColorStateList from '../../../android/content/res/ColorStateList';
import CompoundButton from '../../../android/widget/CompoundButton';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
import Field from '../../../java/lang/reflect/Field';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default class CompoundButtonCompat {
    public static class: Class<CompoundButtonCompat>;
    public static setButtonTintList(param0: CompoundButton, param1: ColorStateList): void;
    public static setButtonTintMode(param0: CompoundButton, param1: Mode): void;
    public static getButtonTintMode(param0: CompoundButton): Mode;
    public static getButtonDrawable(param0: CompoundButton): Drawable;
    public static getButtonTintList(param0: CompoundButton): ColorStateList;
}
