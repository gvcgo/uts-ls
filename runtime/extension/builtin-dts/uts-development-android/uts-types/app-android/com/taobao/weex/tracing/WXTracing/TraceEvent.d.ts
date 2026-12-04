import SparseArray from '../../../../../android/util/SparseArray';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
export default class TraceEvent {
    public static class: Class<TraceEvent>;
    public isSegment: boolean;
    public tname: string;
    public parentId: number;
    public fname: string;
    public ph: string;
    public name: string;
    public ts: number;
    public payload: string;
    public duration: number;
    public iid: string;
    public firstScreenFinish: boolean;
    public parentRef: string;
    public ref: string;
    public traceId: number;
    public parseJsonTime: number;
    public subEvents: SparseArray<any>;
    public classname: string;
    public extParams: Map<any, any>;
    public constructor();
    public submit(): void;
}
