import Random from '../../java/util/Random';
import Class from '../../java/lang/Class';
import Random from '../../kotlin/random/Random';
export default class AbstractPlatformRandom extends Random {
    public static class: Class<AbstractPlatformRandom>;
    public constructor();
    public nextInt(param0: number, param1: number): number;
    public getImpl(): Random;
    public nextFloat(): number;
    public nextBoolean(): boolean;
    public nextLong(param0: number, param1: number): number;
    public nextLong(): number;
    public nextDouble(param0: number): number;
    public nextBits(param0: number): number;
    public nextLong(param0: number): number;
    public nextBytes(param0: number[], param1: number, param2: number): number[];
    public nextInt(param0: number): number;
    public nextDouble(): number;
    public nextBytes(param0: number[]): number[];
    public nextDouble(param0: number, param1: number): number;
    public nextInt(): number;
    public nextBytes(param0: number): number[];
}
