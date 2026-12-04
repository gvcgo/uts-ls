import WXJSExceptionInfo from '../../../../com/taobao/weex/common/WXJSExceptionInfo';
import Class from '../../../../java/lang/Class';
export default interface IWXJSExceptionAdapter {
    onJSException(param0: WXJSExceptionInfo): void;
}
