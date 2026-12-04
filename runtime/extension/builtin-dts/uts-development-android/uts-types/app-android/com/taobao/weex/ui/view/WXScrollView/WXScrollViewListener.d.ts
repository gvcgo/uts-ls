import WXScrollView from '../../../../../../com/taobao/weex/ui/view/WXScrollView';
import Class from '../../../../../../java/lang/Class';
export default interface WXScrollViewListener {
    onScrollChanged(param0: WXScrollView, param1: number, param2: number, param3: number, param4: number): void;
    onScrollToBottom(param0: WXScrollView, param1: number, param2: number): void;
    onScrollStopped(param0: WXScrollView, param1: number, param2: number): void;
    onScroll(param0: WXScrollView, param1: number, param2: number): void;
}
