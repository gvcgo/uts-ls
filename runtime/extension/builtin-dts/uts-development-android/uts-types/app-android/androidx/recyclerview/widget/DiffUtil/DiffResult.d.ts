import List from '../../../../java/util/List';
import ListUpdateCallback from '../../../../androidx/recyclerview/widget/ListUpdateCallback';
import Adapter from '../../../../androidx/recyclerview/widget/RecyclerView/Adapter';
import Collection from '../../../../java/util/Collection';
import PostponedUpdate from '../../../../androidx/recyclerview/widget/DiffUtil/PostponedUpdate';
import Class from '../../../../java/lang/Class';
import Callback from '../../../../androidx/recyclerview/widget/DiffUtil/Callback';
export default class DiffResult {
    public static class: Class<DiffResult>;
    public static NO_POSITION: number;
    public constructor(param0: Callback, param1: List<any>, param2: number[], param3: number[], param4: boolean);
    public convertNewPositionToOld(param0: number): number;
    public dispatchUpdatesTo(param0: Adapter<any>): void;
    public dispatchUpdatesTo(param0: ListUpdateCallback): void;
    public convertOldPositionToNew(param0: number): number;
}
