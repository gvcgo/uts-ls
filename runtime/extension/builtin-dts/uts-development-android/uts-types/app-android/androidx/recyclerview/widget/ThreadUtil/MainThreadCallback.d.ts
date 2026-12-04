import Class from '../../../../java/lang/Class';
import Tile from '../../../../androidx/recyclerview/widget/TileList/Tile';
export default interface MainThreadCallback<T> {
    updateItemCount(param0: number, param1: number): void;
    addTile(param0: number, param1: Tile<any>): void;
    removeTile(param0: number, param1: number): void;
}
