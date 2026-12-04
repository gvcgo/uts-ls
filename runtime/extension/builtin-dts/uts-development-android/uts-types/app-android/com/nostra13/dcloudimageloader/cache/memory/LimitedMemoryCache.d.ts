import List from '../../../../../java/util/List';
import AtomicInteger from '../../../../../java/util/concurrent/atomic/AtomicInteger';
import Bitmap from '../../../../../android/graphics/Bitmap';
import BaseMemoryCache from '../../../../../com/nostra13/dcloudimageloader/cache/memory/BaseMemoryCache';
import Class from '../../../../../java/lang/Class';
export default class LimitedMemoryCache extends BaseMemoryCache {
    public static class: Class<LimitedMemoryCache>;
    public constructor(param0: number);
    protected getSize(param0: Bitmap): number;
    public put(param0: string, param1: Bitmap): boolean;
    public remove(param0: string): Bitmap;
    protected getSizeLimit(): number;
    public clear(): void;
    protected removeNext(): Bitmap;
}
