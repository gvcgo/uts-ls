import Callback from '../../../../androidx/recyclerview/widget/ItemTouchHelper/Callback';
import ViewHolder from '../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../../java/lang/Class';
import RecyclerView from '../../../../androidx/recyclerview/widget/RecyclerView';
export default class SimpleCallback extends Callback {
    public static class: Class<SimpleCallback>;
    public constructor(param0: number, param1: number);
    public setDefaultSwipeDirs(param0: number): void;
    public setDefaultDragDirs(param0: number): void;
    public getSwipeDirs(param0: RecyclerView, param1: ViewHolder): number;
    public getDragDirs(param0: RecyclerView, param1: ViewHolder): number;
    public getMovementFlags(param0: RecyclerView, param1: ViewHolder): number;
}
