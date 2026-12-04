import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Resolution {
    public static class: Class<Resolution>;
    public constructor(param0: string, param1: string, param2: number, param3: number);
    public getId(): string;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getHorizontalDpi(): number;
    public getLabel(): string;
    public getVerticalDpi(): number;
    public hashCode(): number;
}
