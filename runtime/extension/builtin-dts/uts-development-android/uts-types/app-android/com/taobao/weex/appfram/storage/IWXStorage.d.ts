import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default interface IWXStorage {
    removeItem(param0: string, param1: JSCallback): void;
    setItem(param0: string, param1: string, param2: JSCallback): void;
    getAllKeys(param0: JSCallback): void;
    length(param0: JSCallback): void;
    getItem(param0: string, param1: JSCallback): void;
    setItemPersistent(param0: string, param1: string, param2: JSCallback): void;
}
