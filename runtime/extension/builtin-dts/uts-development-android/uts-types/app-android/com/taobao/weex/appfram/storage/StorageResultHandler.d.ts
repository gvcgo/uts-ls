import List from '../../../../../java/util/List';
import Map from '../../../../../java/util/Map';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default class StorageResultHandler {
    public static class: Class<StorageResultHandler>;
    public static getItemResult(param0: string): Map<any, any>;
    public static handleInvalidParam(param0: JSCallback): void;
    public static getAllkeysResult(param0: List<any>): Map<any, any>;
    public static setItemResult(param0: boolean): Map<any, any>;
    public static handleNoHandlerError(param0: JSCallback): void;
    public static removeItemResult(param0: boolean): Map<any, any>;
    public static getLengthResult(param0: number): Map<any, any>;
}
