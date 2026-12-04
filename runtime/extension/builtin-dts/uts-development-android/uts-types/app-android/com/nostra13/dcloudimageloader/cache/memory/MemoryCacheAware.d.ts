import Bitmap from '../../../../../android/graphics/Bitmap';
import Collection from '../../../../../java/util/Collection';
import Class from '../../../../../java/lang/Class';
export default interface MemoryCacheAware {
    get(param0: string): Bitmap;
    put(param0: string, param1: Bitmap): boolean;
    remove(param0: string): Bitmap;
    keys(): Collection<any>;
    clear(): void;
}
