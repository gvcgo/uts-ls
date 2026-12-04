import Class from '../../../../../java/lang/Class';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default interface IRenderResult<T> {
    getComponent(): WXComponent<any>;
}
