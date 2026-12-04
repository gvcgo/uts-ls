import Class from '../../java/lang/Class';
export default interface AttributeSet {
    getAttributeBooleanValue(param0: number, param1: boolean): boolean;
    getAttributeListValue(param0: number, param1: string[], param2: number): number;
    getAttributeCount(): number;
    getAttributeFloatValue(param0: string, param1: string, param2: number): number;
    getIdAttributeResourceValue(param0: number): number;
    getAttributeNameResource(param0: number): number;
    getClassAttribute(): string;
    getAttributeResourceValue(param0: string, param1: string, param2: number): number;
    getPositionDescription(): string;
    getStyleAttribute(): number;
    getAttributeBooleanValue(param0: string, param1: string, param2: boolean): boolean;
    getAttributeName(param0: number): string;
    getAttributeFloatValue(param0: number, param1: number): number;
    getAttributeValue(param0: string, param1: string): string;
    getAttributeListValue(param0: string, param1: string, param2: string[], param3: number): number;
    getAttributeUnsignedIntValue(param0: string, param1: string, param2: number): number;
    getAttributeResourceValue(param0: number, param1: number): number;
    getAttributeNamespace(param0: number): string;
    getAttributeIntValue(param0: number, param1: number): number;
    getAttributeIntValue(param0: string, param1: string, param2: number): number;
    getAttributeUnsignedIntValue(param0: number, param1: number): number;
    getIdAttribute(): string;
    getAttributeValue(param0: number): string;
}
