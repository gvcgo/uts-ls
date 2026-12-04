import Class from '../../../../java/lang/Class';
import Tile from '../../../../androidx/recyclerview/widget/TileList/Tile';
export default interface BackgroundCallback<T> {
    loadTile(param0: number, param1: number): void;
    updateRange(param0: number, param1: number, param2: number, param3: number, param4: number): void;
    recycleTile(param0: Tile<any>): void;
    refresh(param0: number): void;
}
