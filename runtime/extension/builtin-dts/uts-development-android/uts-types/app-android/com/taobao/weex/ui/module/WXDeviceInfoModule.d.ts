import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import JSONObject from '../../../../../com/alibaba/fastjson/JSONObject';
import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default class WXDeviceInfoModule extends WXModule {
    public static class: Class<WXDeviceInfoModule>;
    public constructor();
    public enableFullScreenHeight(param0: JSCallback, param1: JSONObject): void;
}
