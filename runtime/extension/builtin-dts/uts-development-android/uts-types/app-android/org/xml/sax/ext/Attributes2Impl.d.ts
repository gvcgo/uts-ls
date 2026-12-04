import AttributesImpl from '../../../../org/xml/sax/helpers/AttributesImpl';
import Attributes2 from '../../../../org/xml/sax/ext/Attributes2';
import Attributes from '../../../../org/xml/sax/Attributes';
import Class from '../../../../java/lang/Class';
export default class Attributes2Impl extends AttributesImpl implements Attributes2 {
    public static class: Class<Attributes2Impl>;
    public constructor(param0: Attributes);
    public constructor();
    public setAttributes(param0: Attributes): void;
    public isDeclared(param0: string): boolean;
    public setDeclared(param0: number, param1: boolean): void;
    public isDeclared(param0: string, param1: string): boolean;
    public isSpecified(param0: string, param1: string): boolean;
    public isSpecified(param0: number): boolean;
    public removeAttribute(param0: number): void;
    public isDeclared(param0: number): boolean;
    public setSpecified(param0: number, param1: boolean): void;
    public addAttribute(param0: string, param1: string, param2: string, param3: string, param4: string): void;
    public isSpecified(param0: string): boolean;
}
