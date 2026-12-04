import Companion from '../../kotlin/random/XorWowRandom/Companion';
import Class from '../../java/lang/Class';
import Random from '../../kotlin/random/Random';
import Serializable from '../../java/io/Serializable';
export default class XorWowRandom extends Random implements Serializable {
    public static class: Class<XorWowRandom>;
    public constructor(param0: number, param1: number);
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number);
    public nextInt(param0: number, param1: number): number;
    public nextBits(param0: number): number;
    public nextInt(param0: number): number;
    public nextInt(): number;
}
