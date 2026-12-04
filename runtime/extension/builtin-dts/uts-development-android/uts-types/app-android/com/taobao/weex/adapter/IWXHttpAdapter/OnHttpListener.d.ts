import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import WXResponse from '../../../../../com/taobao/weex/common/WXResponse';
export default interface OnHttpListener {
    onHeadersReceived(param0: number, param1: Map<any, any>): void;
    onHttpUploadProgress(param0: number): void;
    onHttpFinish(param0: WXResponse): void;
    onHttpResponseProgress(param0: number): void;
    onHttpStart(): void;
}
