import GenericGF from '../../../../../com/dcloud/zxing2/common/reedsolomon/GenericGF';
import Class from '../../../../../java/lang/Class';
export default class GenericGFPoly {
    public static class: Class<GenericGFPoly>;
    public constructor(param0: GenericGF, param1: number[]);
    public toString(): string;
    public getCoefficient(param0: number): number;
    public addOrSubtract(param0: GenericGFPoly): GenericGFPoly;
    public isZero(): boolean;
    public evaluateAt(param0: number): number;
    public multiply(param0: GenericGFPoly): GenericGFPoly;
    public multiplyByMonomial(param0: number, param1: number): GenericGFPoly;
    public getDegree(): number;
    public getCoefficients(): number[];
    public multiply(param0: number): GenericGFPoly;
    public divide(param0: GenericGFPoly): GenericGFPoly[];
}
