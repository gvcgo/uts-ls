import Bitmap from '../../../../../../android/graphics/Bitmap';
import Collection from '../../../../../../java/util/Collection';
import Map from '../../../../../../java/util/Map';
import MemoryCacheAware from '../../../../../../com/nostra13/dcloudimageloader/cache/memory/MemoryCacheAware';
import Class from '../../../../../../java/lang/Class';
export default class LimitedAgeMemoryCache implements MemoryCacheAware {
    public static class: Class<LimitedAgeMemoryCache>;
    public constructor(param0: MemoryCacheAware, param1: number);
    public get(param0: string): Bitmap;
    public put(param0: string, param1: Bitmap): boolean;
    public remove(param0: string): Bitmap;
    public keys(): Collection<any>;
    public clear(): void;
}
