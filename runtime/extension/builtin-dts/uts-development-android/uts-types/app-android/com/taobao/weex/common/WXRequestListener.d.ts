import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import WXResponse from '../../../../com/taobao/weex/common/WXResponse';
export default interface WXRequestListener {
    onError(param0: number, param1: Object, param2: WXResponse): void;
    onSuccess(param0: number, param1: Object, param2: WXResponse): void;
}
