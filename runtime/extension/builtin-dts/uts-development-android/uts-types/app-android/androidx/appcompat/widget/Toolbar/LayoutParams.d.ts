import LayoutParams from '../../../../androidx/appcompat/app/ActionBar/LayoutParams';
import MarginLayoutParams from '../../../../android/view/ViewGroup/MarginLayoutParams';
import Context from '../../../../android/content/Context';
import LayoutParams from '../../../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../../../android/util/AttributeSet';
import Class from '../../../../java/lang/Class';
export default class LayoutParams extends LayoutParams {
    public static class: Class<LayoutParams>;
    public mViewType: number;
    public static SYSTEM: number;
    public static EXPANDED: number;
    public static CUSTOM: number;
    public constructor(param0: number, param1: number);
    public constructor(param0: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: number, param1: number, param2: number);
    public constructor(param0: LayoutParams);
    public constructor(param0: MarginLayoutParams);
    public constructor(param0: LayoutParams);
    public constructor(param0: LayoutParams);
    public copyMarginsFromCompat(param0: MarginLayoutParams): void;
}
