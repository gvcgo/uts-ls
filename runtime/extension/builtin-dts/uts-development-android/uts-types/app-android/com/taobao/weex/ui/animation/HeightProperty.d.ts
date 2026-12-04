import LayoutParams from '../../../../../android/view/ViewGroup/LayoutParams';
import LayoutParamsProperty from '../../../../../com/taobao/weex/ui/animation/LayoutParamsProperty';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import Integer from '../../../../../java/lang/Integer';
export default class HeightProperty extends LayoutParamsProperty {
    public static class: Class<HeightProperty>;
    public constructor();
    public set(param0: Object, param1: Object): void;
    protected getProperty(param0: LayoutParams): Integer;
    public get(param0: Object): Object;
    public get(param0: View): Integer;
    protected setProperty(param0: LayoutParams, param1: Integer): void;
    public set(param0: View, param1: Integer): void;
}
