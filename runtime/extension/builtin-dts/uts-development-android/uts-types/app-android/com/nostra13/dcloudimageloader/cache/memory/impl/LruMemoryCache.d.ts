import LinkedHashMap from '../../../../../../java/util/LinkedHashMap';
import Bitmap from '../../../../../../android/graphics/Bitmap';
import Collection from '../../../../../../java/util/Collection';
import MemoryCacheAware from '../../../../../../com/nostra13/dcloudimageloader/cache/memory/MemoryCacheAware';
import Class from '../../../../../../java/lang/Class';
export default class LruMemoryCache implements MemoryCacheAware {
    public static class: Class<LruMemoryCache>;
    public constructor(param0: number);
    public toString(): string;
    public get(param0: string): Bitmap;
    public put(param0: string, param1: Bitmap): boolean;
    public remove(param0: string): Bitmap;
    public keys(): Collection<any>;
    public clear(): void;
}
