import OnResultReceivedListener from '../../../../../com/taobao/weex/appfram/storage/IWXStorageAdapter/OnResultReceivedListener';
import Class from '../../../../../java/lang/Class';
export default interface IWXStorageAdapter {
    static OnResultReceivedListener: typeof OnResultReceivedListener;
    setItemPersistent(param0: string, param1: string, param2: OnResultReceivedListener): void;
    getAllKeys(param0: OnResultReceivedListener): void;
    removeItem(param0: string, param1: OnResultReceivedListener): void;
    setItem(param0: string, param1: string, param2: OnResultReceivedListener): void;
    close(): void;
    getItem(param0: string, param1: OnResultReceivedListener): void;
    length(param0: OnResultReceivedListener): void;
}
