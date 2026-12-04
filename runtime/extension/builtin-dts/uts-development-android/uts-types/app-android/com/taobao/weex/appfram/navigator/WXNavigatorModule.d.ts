import Context from '../../../../../android/content/Context';
import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import JSONObject from '../../../../../com/alibaba/fastjson/JSONObject';
import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default class WXNavigatorModule extends WXModule {
    public static class: Class<WXNavigatorModule>;
    public static MSG_SUCCESS: string;
    public static CALLBACK_MESSAGE: string;
    public static MSG_FAILED: string;
    public static MSG_PARAM_ERR: string;
    public static CALLBACK_RESULT: string;
    public constructor();
    public clearNavBarRightItem(param0: string, param1: JSCallback): void;
    public clearNavBarMoreItem(param0: string, param1: JSCallback): void;
    public clearNavBarLeftItem(param0: string, param1: JSCallback): void;
    public setNavBarTitle(param0: string, param1: JSCallback): void;
    public push(param0: string, param1: JSCallback): void;
    public close(param0: JSONObject, param1: JSCallback, param2: JSCallback): void;
    public setNavBarMoreItem(param0: string, param1: JSCallback): void;
    public open(param0: JSONObject, param1: JSCallback, param2: JSCallback): void;
    public setNavBarLeftItem(param0: string, param1: JSCallback): void;
    public pop(param0: string, param1: JSCallback): void;
    public setNavBarHidden(param0: string, param1: string): void;
    public setNavBarRightItem(param0: string, param1: JSCallback): void;
}
