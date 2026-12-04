import SparseArray from '../../../../android/util/SparseArray';
import Adapter from '../../../../androidx/recyclerview/widget/RecyclerView/Adapter';
import ViewHolder from '../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../../java/lang/Class';
import ScrapData from '../../../../androidx/recyclerview/widget/RecyclerView/RecycledViewPool/ScrapData';
export default class RecycledViewPool {
    public static class: Class<RecycledViewPool>;
    public mScrap: SparseArray<any>;
    public constructor();
    public putRecycledView(param0: ViewHolder): void;
    public getRecycledViewCount(param0: number): number;
    public factorInBindTime(param0: number, param1: number): void;
    public setMaxRecycledViews(param0: number, param1: number): void;
    public detach(): void;
    public willCreateInTime(param0: number, param1: number, param2: number): boolean;
    public factorInCreateTime(param0: number, param1: number): void;
    public attach(): void;
    public size(): number;
    public onAdapterChanged(param0: Adapter<any>, param1: Adapter<any>, param2: boolean): void;
    public willBindInTime(param0: number, param1: number, param2: number): boolean;
    public clear(): void;
    public runningAverage(param0: number, param1: number): number;
    public getRecycledView(param0: number): ViewHolder;
}
