import Context from '../../../../android/content/Context';
import LayoutParams from '../../../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../../../android/util/AttributeSet';
import Class from '../../../../java/lang/Class';
export default class LayoutParams extends LayoutParams {
    public static class: Class<LayoutParams>;
    public position: number;
    public isDecor: boolean;
    public widthFactor: number;
    public needsMeasure: boolean;
    public childIndex: number;
    public gravity: number;
    public constructor();
    public constructor(param0: Context, param1: AttributeSet);
}
