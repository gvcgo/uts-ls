import TypeInfo from '../../../org/w3c/dom/TypeInfo';
import Class from '../../../java/lang/Class';
export default class TypeInfoProvider {
    public static class: Class<TypeInfoProvider>;
    protected constructor();
    public getElementTypeInfo(): TypeInfo;
    public isSpecified(param0: number): boolean;
    public isIdAttribute(param0: number): boolean;
    public getAttributeTypeInfo(param0: number): TypeInfo;
}
