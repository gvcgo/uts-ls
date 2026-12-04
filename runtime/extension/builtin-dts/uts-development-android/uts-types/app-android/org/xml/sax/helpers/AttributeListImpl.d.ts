import AttributeList from '../../../../org/xml/sax/AttributeList';
import Class from '../../../../java/lang/Class';
export default class AttributeListImpl implements AttributeList {
    public static class: Class<AttributeListImpl>;
    public constructor(param0: AttributeList);
    public constructor();
    public removeAttribute(param0: string): void;
    public getValue(param0: number): string;
    public getLength(): number;
    public clear(): void;
    public getName(param0: number): string;
    public getType(param0: number): string;
    public addAttribute(param0: string, param1: string, param2: string): void;
    public getValue(param0: string): string;
    public setAttributeList(param0: AttributeList): void;
    public getType(param0: string): string;
}
