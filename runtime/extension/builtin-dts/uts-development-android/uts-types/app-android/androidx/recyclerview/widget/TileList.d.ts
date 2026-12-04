import SparseArray from '../../../android/util/SparseArray';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Tile from '../../../androidx/recyclerview/widget/TileList/Tile';
export default class TileList<T> {
    public static class: Class<TileList<any>>;
    public mTileSize: number;
    public mLastAccessedTile: Tile<any>;
    static Tile: typeof Tile;
    public constructor(param0: number);
    public getItemAt(param0: number): Object;
    public size(): number;
    public removeAtPos(param0: number): Tile<any>;
    public getAtIndex(param0: number): Tile<any>;
    public clear(): void;
    public addOrReplace(param0: Tile<any>): Tile<any>;
}
