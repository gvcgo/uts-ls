import Context from '../../../../android/content/Context';
import LayoutParams from '../../../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../../../android/util/AttributeSet';
import Class from '../../../../java/lang/Class';
import LayoutParams from '../../../../androidx/appcompat/widget/LinearLayoutCompat/LayoutParams';
export default class LayoutParams extends LayoutParams {
    public static class: Class<LayoutParams>;
    public isOverflowButton: boolean;
    public expanded: boolean;
    public expandable: boolean;
    public extraPixels: number;
    public preventEdgeOffset: boolean;
    public cellsUsed: number;
    public constructor(param0: LayoutParams);
    public constructor(param0: number, param1: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: LayoutParams);
    public constructor(param0: number, param1: number, param2: boolean);
}
