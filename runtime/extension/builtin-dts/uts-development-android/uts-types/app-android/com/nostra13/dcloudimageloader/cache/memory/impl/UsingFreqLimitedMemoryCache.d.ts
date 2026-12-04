import Reference from '../../../../../../java/lang/ref/Reference';
import LimitedMemoryCache from '../../../../../../com/nostra13/dcloudimageloader/cache/memory/LimitedMemoryCache';
import Bitmap from '../../../../../../android/graphics/Bitmap';
import Map from '../../../../../../java/util/Map';
import Class from '../../../../../../java/lang/Class';
export default class UsingFreqLimitedMemoryCache extends LimitedMemoryCache {
    public static class: Class<UsingFreqLimitedMemoryCache>;
    public constructor(param0: number);
    public get(param0: string): Bitmap;
    protected getSize(param0: Bitmap): number;
    public put(param0: string, param1: Bitmap): boolean;
    public remove(param0: string): Bitmap;
    public clear(): void;
    protected createReference(param0: Bitmap): Reference<any>;
    protected removeNext(): Bitmap;
}
