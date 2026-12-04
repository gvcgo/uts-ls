import Context from '../../../android/content/Context';
import WXSDKInstance from '../../../com/taobao/weex/WXSDKInstance';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import BroadcastReceiver from '../../../android/content/BroadcastReceiver';
export default class WXGlobalEventReceiver extends BroadcastReceiver {
    public static class: Class<WXGlobalEventReceiver>;
    public static EVENT_ACTION: string;
    public static EVENT_NAME: string;
    public static EVENT_PARAMS: string;
    public static EVENT_WX_INSTANCEID: string;
    public constructor();
    public constructor(param0: WXSDKInstance);
    public onReceive(param0: Context, param1: Intent): void;
}
