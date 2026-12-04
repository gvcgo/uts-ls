import OnNestedInstanceEventListener from '../../../../../com/taobao/weex/ui/component/NestedContainer/OnNestedInstanceEventListener';
import Class from '../../../../../java/lang/Class';
import ViewGroup from '../../../../../android/view/ViewGroup';
export default interface NestedContainer {
    static OnNestedInstanceEventListener: typeof OnNestedInstanceEventListener;
    reload(): void;
    setOnNestEventListener(param0: OnNestedInstanceEventListener): void;
    getViewContainer(): ViewGroup;
    renderNewURL(param0: string): void;
}
