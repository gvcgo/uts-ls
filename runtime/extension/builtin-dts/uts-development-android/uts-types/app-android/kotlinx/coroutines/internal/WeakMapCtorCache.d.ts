import CtorCache from '../../../kotlinx/coroutines/internal/CtorCache';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Class from '../../../java/lang/Class';
import ReentrantReadWriteLock from '../../../java/util/concurrent/locks/ReentrantReadWriteLock';
import WeakHashMap from '../../../java/util/WeakHashMap';
export default class WeakMapCtorCache extends CtorCache {
    public static class: Class<WeakMapCtorCache>;
    public static INSTANCE: WeakMapCtorCache;
    public static get(param0: Class<any>): Function1<any>;
}
