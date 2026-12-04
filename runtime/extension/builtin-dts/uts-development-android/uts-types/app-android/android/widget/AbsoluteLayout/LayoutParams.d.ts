import Context from '../../../android/content/Context';
import LayoutParams from '../../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
export default class LayoutParams extends LayoutParams {
    public static class: Class<LayoutParams>;
    public y: number;
    public x: number;
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: LayoutParams);
    public debug(param0: string): string;
}
