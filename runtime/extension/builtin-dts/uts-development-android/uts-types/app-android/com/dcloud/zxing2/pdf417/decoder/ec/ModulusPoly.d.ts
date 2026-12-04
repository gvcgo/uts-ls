import ModulusGF from '../../../../../../com/dcloud/zxing2/pdf417/decoder/ec/ModulusGF';
import Class from '../../../../../../java/lang/Class';
export default class ModulusPoly {
    public static class: Class<ModulusPoly>;
    public constructor(param0: ModulusGF, param1: number[]);
    public toString(): string;
    public subtract(param0: ModulusPoly): ModulusPoly;
    public negative(): ModulusPoly;
    public getCoefficient(param0: number): number;
    public divide(param0: ModulusPoly): ModulusPoly[];
    public isZero(): boolean;
    public evaluateAt(param0: number): number;
    public add(param0: ModulusPoly): ModulusPoly;
    public getDegree(): number;
    public multiply(param0: number): ModulusPoly;
    public multiply(param0: ModulusPoly): ModulusPoly;
    public multiplyByMonomial(param0: number, param1: number): ModulusPoly;
    public getCoefficients(): number[];
}
