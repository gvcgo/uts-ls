import ModuleFactory from '../../../../../com/taobao/weex/bridge/ModuleFactory';
import Map from '../../../../../java/util/Map';
import IFComponentHolder from '../../../../../com/taobao/weex/ui/IFComponentHolder';
import Class from '../../../../../java/lang/Class';
export default class RegisterCache {
    public static class: Class<RegisterCache>;
    public enableAutoScan(): boolean;
    public setEnableAutoScan(param0: boolean): void;
    public setEnable(param0: boolean): void;
    public cacheModule(param0: string, param1: ModuleFactory<any>, param2: boolean): boolean;
    public idle(param0: boolean): boolean;
    public cacheComponent(param0: string, param1: IFComponentHolder, param2: Map<any, any>): boolean;
    public setDoNotCacheSize(param0: number): void;
    public static getInstance(): RegisterCache;
}
