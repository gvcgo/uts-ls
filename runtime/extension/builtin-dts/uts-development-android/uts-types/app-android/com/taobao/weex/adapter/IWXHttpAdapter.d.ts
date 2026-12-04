import OnHttpListener from '../../../../com/taobao/weex/adapter/IWXHttpAdapter/OnHttpListener';
import WXRequest from '../../../../com/taobao/weex/common/WXRequest';
import Class from '../../../../java/lang/Class';
export default interface IWXHttpAdapter {
    static OnHttpListener: typeof OnHttpListener;
    sendRequest(param0: WXRequest, param1: OnHttpListener): void;
}
