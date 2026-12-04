import IWXStorageAdapter from '../../../../../com/taobao/weex/appfram/storage/IWXStorageAdapter';
import DestroyableModule from '../../../../../com/taobao/weex/WXSDKEngine/DestroyableModule';
import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
import IWXStorage from '../../../../../com/taobao/weex/appfram/storage/IWXStorage';
export default class WXStorageModule extends DestroyableModule implements IWXStorage {
    public static class: Class<WXStorageModule>;
    public mStorageAdapter: IWXStorageAdapter;
    public constructor();
    public removeItem(param0: string, param1: JSCallback): void;
    public setItem(param0: string, param1: string, param2: JSCallback): void;
    public getAllKeys(param0: JSCallback): void;
    public destroy(): void;
    public length(param0: JSCallback): void;
    public getItem(param0: string, param1: JSCallback): void;
    public setItemPersistent(param0: string, param1: string, param2: JSCallback): void;
}
