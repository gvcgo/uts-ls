import Toast from '../../../../../android/widget/Toast';
import DestroyableModule from '../../../../../com/taobao/weex/WXSDKEngine/DestroyableModule';
import JSONObject from '../../../../../com/alibaba/fastjson/JSONObject';
import Dialog from '../../../../../android/app/Dialog';
import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default class WXModalUIModule extends DestroyableModule {
    public static class: Class<WXModalUIModule>;
    public static DURATION: string;
    public static DATA: string;
    public static OK: string;
    public static MESSAGE: string;
    public static OK_TITLE: string;
    public static GRAVITY: string;
    public static CANCEL: string;
    public static RESULT: string;
    public static DEFAULT: string;
    public static CANCEL_TITLE: string;
    public constructor();
    public alert(param0: JSONObject, param1: JSCallback): void;
    public confirm(param0: JSONObject, param1: JSCallback): void;
    public prompt(param0: JSONObject, param1: JSCallback): void;
    public destroy(): void;
    public toast(param0: JSONObject): void;
}
