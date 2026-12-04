import Serializable from '../../../java/io/Serializable';
import DefaultConstructorMarker from '../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Random from '../../../kotlin/random/Random';
export default class Default extends Random implements Serializable {
    public static class: Class<Default>;
    public constructor(param0: DefaultConstructorMarker);
    public nextInt(param0: number, param1: number): number;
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
