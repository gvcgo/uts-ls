import ColorStateList from '../../../android/content/res/ColorStateList';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
export default class TintInfo {
    public static class: Class<TintInfo>;
    public mTintList: ColorStateList;
    public mHasTintList: boolean;
    public mTintMode: Mode;
    public mHasTintMode: boolean;
    public constructor();
    public clear(): void;
}
