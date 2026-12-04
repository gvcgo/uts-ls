import Reference from '../../../../../../java/lang/ref/Reference';
import Bitmap from '../../../../../../android/graphics/Bitmap';
import BaseMemoryCache from '../../../../../../com/nostra13/dcloudimageloader/cache/memory/BaseMemoryCache';
import Class from '../../../../../../java/lang/Class';
export default class WeakMemoryCache extends BaseMemoryCache {
    public static class: Class<WeakMemoryCache>;
    public constructor();
    protected createReference(param0: Bitmap): Reference<any>;
}
