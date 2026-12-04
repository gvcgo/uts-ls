import Random from '../../java/util/Random';
import Class from '../../java/lang/Class';
import AbstractPlatformRandom from '../../kotlin/random/AbstractPlatformRandom';
import 1 from '../../kotlin/random/FallbackThreadLocalRandom/implStorage/1';
export default class FallbackThreadLocalRandom extends AbstractPlatformRandom {
    public static class: Class<FallbackThreadLocalRandom>;
    public constructor();
    public getImpl(): Random;
}
