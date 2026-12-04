import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class DataCallback<T> {
    public static class: Class<DataCallback<any>>;
    public constructor();
    public fillData(param0: Object[], param1: number, param2: number): void;
    public getMaxCachedTiles(): number;
    public refreshData(): number;
    public recycleData(param0: Object[], param1: number): void;
}
