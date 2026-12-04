import Random from '../../java/util/Random';
import Class from '../../java/lang/Class';
import AbstractPlatformRandom from '../../kotlin/random/AbstractPlatformRandom';
import Companion from '../../kotlin/random/PlatformRandom/Companion';
import Serializable from '../../java/io/Serializable';
export default class PlatformRandom extends AbstractPlatformRandom implements Serializable {
    public static class: Class<PlatformRandom>;
    public constructor(param0: Random);
    public getImpl(): Random;
}
