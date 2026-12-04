import Context from '../../../../../android/content/Context';
import OnResultReceivedListener from '../../../../../com/taobao/weex/appfram/storage/IWXStorageAdapter/OnResultReceivedListener';
import Runnable from '../../../../../java/lang/Runnable';
import List from '../../../../../java/util/List';
import IWXStorageAdapter from '../../../../../com/taobao/weex/appfram/storage/IWXStorageAdapter';
import Class from '../../../../../java/lang/Class';
import ExecutorService from '../../../../../java/util/concurrent/ExecutorService';
import WXSQLiteOpenHelper from '../../../../../com/taobao/weex/appfram/storage/WXSQLiteOpenHelper';
export default class DefaultWXStorage implements IWXStorageAdapter {
    public static class: Class<DefaultWXStorage>;
    public constructor(param0: Context);
    public close(): void;
    public setItemPersistent(param0: string, param1: string, param2: OnResultReceivedListener): void;
    public getAllKeys(param0: OnResultReceivedListener): void;
    public removeItem(param0: string, param1: OnResultReceivedListener): void;
    public setItem(param0: string, param1: string, param2: OnResultReceivedListener): void;
    public getItem(param0: string, param1: OnResultReceivedListener): void;
    public length(param0: OnResultReceivedListener): void;
}
