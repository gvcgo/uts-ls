import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Size {
    public static class: Class<Size>;
    public constructor(param0: number, param1: number);
    public toString(): string;
    public getWidth(): number;
    public equals(param0: Object): boolean;
    public getHeight(): number;
    public hashCode(): number;
    public static parseSize(param0: string): Size;
}
