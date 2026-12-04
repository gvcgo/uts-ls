import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class GetStorageInfoSuccess extends io.dcloud.uts.UTSObject {
    public static class: Class<GetStorageInfoSuccess>;
    public constructor(param0: io.dcloud.uts.UTSArray, param1: Number, param2: Number);
    public setLimitSize(param0: Number): void;
    public getLimitSize(): Number;
    public getKeys(): io.dcloud.uts.UTSArray;
    public setKeys(param0: io.dcloud.uts.UTSArray): void;
    public getCurrentSize(): Number;
    public setCurrentSize(param0: Number): void;
}
