import SparseIntArray from '../../../../android/util/SparseIntArray';
import Class from '../../../../java/lang/Class';
export default class SpanSizeLookup {
    public static class: Class<SpanSizeLookup>;
    public mSpanGroupIndexCache: SparseIntArray;
    public mSpanIndexCache: SparseIntArray;
    public constructor();
    public isSpanIndexCacheEnabled(): boolean;
    public invalidateSpanGroupIndexCache(): void;
    public setSpanIndexCacheEnabled(param0: boolean): void;
    public invalidateSpanIndexCache(): void;
    public getSpanGroupIndex(param0: number, param1: number): number;
    public getCachedSpanGroupIndex(param0: number, param1: number): number;
    public isSpanGroupIndexCacheEnabled(): boolean;
    public getSpanIndex(param0: number, param1: number): number;
    public setSpanGroupIndexCacheEnabled(param0: boolean): void;
    public getSpanSize(param0: number): number;
    public getCachedSpanIndex(param0: number, param1: number): number;
    public static findFirstKeyLessThan(param0: SparseIntArray, param1: number): number;
}
