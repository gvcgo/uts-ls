import WXSDKInstance from '../../../com/taobao/weex/WXSDKInstance';
import OnHttpListener from '../../../com/taobao/weex/adapter/IWXHttpAdapter/OnHttpListener';
import IWXUserTrackAdapter from '../../../com/taobao/weex/adapter/IWXUserTrackAdapter';
import LogDetail from '../../../com/taobao/weex/utils/tools/LogDetail';
import WXInstanceApm from '../../../com/taobao/weex/performance/WXInstanceApm';
import WXResponse from '../../../com/taobao/weex/common/WXResponse';
import Map from '../../../java/util/Map';
import WXPerformance from '../../../com/taobao/weex/common/WXPerformance';
import Class from '../../../java/lang/Class';
import { WXRenderStrategy } from '../../../com/taobao/weex/common/WXRenderStrategy';
export default class WXHttpListener implements OnHttpListener {
    public static class: Class<WXHttpListener>;
    public isPreDownLoadMode: boolean;
    public constructor(param0: WXSDKInstance, param1: string, param2: Map<any, any>, param3: string, param4: WXRenderStrategy, param5: number);
    public constructor(param0: WXSDKInstance);
    public constructor(param0: WXSDKInstance, param1: string);
    public onHttpFinish(param0: WXResponse): void;
    public onSuccess(param0: WXResponse): void;
    protected getInstance(): WXSDKInstance;
    public onHeadersReceived(param0: number, param1: Map<any, any>): void;
    public onInstanceReady(): void;
    public onHttpUploadProgress(param0: number): void;
    public onFail(param0: WXResponse): void;
    public onHttpResponseProgress(param0: number): void;
    public setSDKInstance(param0: WXSDKInstance): void;
    public onHttpStart(): void;
}
