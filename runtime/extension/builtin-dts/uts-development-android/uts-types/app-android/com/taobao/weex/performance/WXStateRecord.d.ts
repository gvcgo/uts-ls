import 1 from '../../../../com/taobao/weex/performance/WXStateRecord/1';
import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
import Info from '../../../../com/taobao/weex/performance/WXStateRecord/Info';
import Runnable from '../../../../java/lang/Runnable';
import RecordList from '../../../../com/taobao/weex/performance/WXStateRecord/RecordList';
export default class WXStateRecord {
    public static class: Class<WXStateRecord>;
    public constructor(param0: any);
    public onJSEngineReload(param0: string): void;
    public recordIPCException(param0: string, param1: string): void;
    public startJSThreadWatchDog(): void;
    public recordAction(param0: string, param1: string): void;
    public onJSCCrash(param0: string): void;
    public recordJsThreadWatch(param0: string): void;
    public recordException(param0: string, param1: string): void;
    public onJSFMInit(): void;
    public getStateInfo(): Map<any, any>;
    public recoreJsfmInitHistory(param0: string): void;
    public static getInstance(): WXStateRecord;
}
