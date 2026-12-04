import Bitmap from '../../../../../../android/graphics/Bitmap';
import Collection from '../../../../../../java/util/Collection';
import MemoryCacheAware from '../../../../../../com/nostra13/dcloudimageloader/cache/memory/MemoryCacheAware';
import Class from '../../../../../../java/lang/Class';
import Comparator from '../../../../../../java/util/Comparator';
export default class FuzzyKeyMemoryCache implements MemoryCacheAware {
    public static class: Class<FuzzyKeyMemoryCache>;
    public constructor(param0: MemoryCacheAware, param1: Comparator<any>);
    public get(param0: string): Bitmap;
    public put(param0: string, param1: Bitmap): boolean;
    public remove(param0: string): Bitmap;
    public clear(): void;
    public keys(): Collection<any>;
}
