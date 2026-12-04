import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class ResultPoint {
    public static class: Class<ResultPoint>;
    public constructor(param0: number, param1: number);
    public getY(): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getX(): number;
    public hashCode(): number;
    public static distance(param0: ResultPoint, param1: ResultPoint): number;
    public static orderBestPatterns(param0: ResultPoint[]): void;
}
