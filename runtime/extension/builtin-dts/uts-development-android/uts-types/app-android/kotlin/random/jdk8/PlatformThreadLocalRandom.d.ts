import Random from '../../../java/util/Random';
import Class from '../../../java/lang/Class';
import AbstractPlatformRandom from '../../../kotlin/random/AbstractPlatformRandom';
export default class PlatformThreadLocalRandom extends AbstractPlatformRandom {
    public static class: Class<PlatformThreadLocalRandom>;
    public constructor();
    public nextInt(param0: number, param1: number): number;
    public nextInt(param0: number): number;
    public nextDouble(): number;
    public getImpl(): Random;
    public nextDouble(param0: number, param1: number): number;
    public nextInt(): number;
    public nextLong(param0: number, param1: number): number;
    public nextLong(): number;
    public nextDouble(param0: number): number;
    public nextLong(param0: number): number;
}
