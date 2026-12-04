import SynchronizedPool from '../../../androidx/core/util/Pools/SynchronizedPool';
import Pool from '../../../androidx/core/util/Pools/Pool';
import SimplePool from '../../../androidx/core/util/Pools/SimplePool';
import Class from '../../../java/lang/Class';
export default class Pools {
    public static class: Class<Pools>;
    static SimplePool: typeof SimplePool;
    static Pool: typeof Pool;
    static SynchronizedPool: typeof SynchronizedPool;
}
