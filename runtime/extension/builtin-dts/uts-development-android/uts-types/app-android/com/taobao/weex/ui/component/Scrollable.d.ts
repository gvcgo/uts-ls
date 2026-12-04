import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import ViewGroup from '../../../../../android/view/ViewGroup';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default interface Scrollable {
    bindStickStyle(param0: WXComponent<any>): void;
    isScrollable(): boolean;
    scrollTo(param0: WXComponent<any>, param1: Map<any, any>): void;
    unbindAppearEvent(param0: WXComponent<any>): void;
    unbindDisappearEvent(param0: WXComponent<any>): void;
    getScrollY(): number;
    getOrientation(): number;
    getView(): ViewGroup;
    getRef(): string;
    bindAppearEvent(param0: WXComponent<any>): void;
    bindDisappearEvent(param0: WXComponent<any>): void;
    unbindStickStyle(param0: WXComponent<any>): void;
    getScrollX(): number;
}
