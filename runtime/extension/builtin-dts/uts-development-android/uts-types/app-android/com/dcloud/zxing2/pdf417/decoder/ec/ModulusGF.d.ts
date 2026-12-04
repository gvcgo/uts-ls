import ModulusPoly from '../../../../../../com/dcloud/zxing2/pdf417/decoder/ec/ModulusPoly';
import Class from '../../../../../../java/lang/Class';
export default class ModulusGF {
    public static class: Class<ModulusGF>;
    public static PDF417_GF: ModulusGF;
    public subtract(param0: number, param1: number): number;
    public log(param0: number): number;
    public inverse(param0: number): number;
    public add(param0: number, param1: number): number;
    public getOne(): ModulusPoly;
    public getSize(): number;
    public getZero(): ModulusPoly;
    public multiply(param0: number, param1: number): number;
    public buildMonomial(param0: number, param1: number): ModulusPoly;
    public exp(param0: number): number;
}
