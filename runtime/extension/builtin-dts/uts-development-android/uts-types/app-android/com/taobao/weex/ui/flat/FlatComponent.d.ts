import Widget from '../../../../../com/taobao/weex/ui/flat/widget/Widget';
import Class from '../../../../../java/lang/Class';
export default interface FlatComponent<T> {
    promoteToView(param0: boolean): boolean;
    getOrCreateFlatWidget(): Widget;
}
