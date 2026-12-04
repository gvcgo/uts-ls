import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class Tile<T> {
    public static class: Class<Tile<any>>;
    public mNext: Tile<any>;
    public mStartPosition: number;
    public mItems: Object[];
    public mItemCount: number;
    public constructor(param0: Class<any>, param1: number);
    public containsPosition(param0: number): boolean;
    public getByPosition(param0: number): Object;
}
