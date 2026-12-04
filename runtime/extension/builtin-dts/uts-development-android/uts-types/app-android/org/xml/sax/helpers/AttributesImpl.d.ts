import Attributes from '../../../../org/xml/sax/Attributes';
import Class from '../../../../java/lang/Class';
export default class AttributesImpl implements Attributes {
    public static class: Class<AttributesImpl>;
    public constructor(param0: Attributes);
    public constructor();
    public getIndex(param0: string, param1: string): number;
    public setQName(param0: number, param1: string): void;
    public getValue(param0: string, param1: string): string;
    public getType(param0: string, param1: string): string;
    public getQName(param0: number): string;
    public getIndex(param0: string): number;
    public getValue(param0: number): string;
    public setAttributes(param0: Attributes): void;
    public setURI(param0: number, param1: string): void;
    public getURI(param0: number): string;
    public setValue(param0: number, param1: string): void;
    public getType(param0: string): string;
    public setType(param0: number, param1: string): void;
    public setAttribute(param0: number, param1: string, param2: string, param3: string, param4: string, param5: string): void;
    public removeAttribute(param0: number): void;
    public getLength(): number;
    public setLocalName(param0: number, param1: string): void;
    public clear(): void;
    public getType(param0: number): string;
    public addAttribute(param0: string, param1: string, param2: string, param3: string, param4: string): void;
    public getValue(param0: string): string;
    public getLocalName(param0: number): string;
}
