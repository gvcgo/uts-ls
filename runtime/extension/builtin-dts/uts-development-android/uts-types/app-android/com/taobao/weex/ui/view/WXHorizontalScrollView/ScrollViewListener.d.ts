import WXHorizontalScrollView from '../../../../../../com/taobao/weex/ui/view/WXHorizontalScrollView';
import Class from '../../../../../../java/lang/Class';
export default interface ScrollViewListener {
    onScrollChanged(param0: WXHorizontalScrollView, param1: number, param2: number, param3: number, param4: number): void;
}
