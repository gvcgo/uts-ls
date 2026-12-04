import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import WXComponent from '../../../com/taobao/weex/ui/component/WXComponent';
export default interface ComponentObserver {
    onViewCreated(param0: WXComponent<any>, param1: View): void;
    onPreDestory(param0: WXComponent<any>): void;
    onCreate(param0: WXComponent<any>): void;
}
