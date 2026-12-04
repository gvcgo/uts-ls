import Companion from '../../kotlin/random/KotlinRandom/Companion';
import Class from '../../java/lang/Class';
import Random from '../../java/util/Random';
import Random from '../../kotlin/random/Random';
export default class KotlinRandom extends Random {
    public static class: Class<KotlinRandom>;
    public constructor(param0: Random);
    public nextFloat(): number;
    public nextBoolean(): boolean;
    public nextLong(): number;
    public nextBytes(param0: number[]): void;
    protected next(param0: number): number;
    public nextInt(param0: number): number;
    public nextDouble(): number;
    public setSeed(param0: number): void;
    public getImpl(): Random;
    public nextInt(): number;
}
