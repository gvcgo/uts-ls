import Enumeration from '../../../../java/util/Enumeration';
import Class from '../../../../java/lang/Class';
export default class NamespaceSupport {
    public static class: Class<NamespaceSupport>;
    public static XMLNS: string;
    public static NSDECL: string;
    public constructor();
    public declarePrefix(param0: string, param1: string): boolean;
    public setNamespaceDeclUris(param0: boolean): void;
    public popContext(): void;
    public pushContext(): void;
    public getDeclaredPrefixes(): Enumeration<any>;
    public getPrefix(param0: string): string;
    public getPrefixes(): Enumeration<any>;
    public getPrefixes(param0: string): Enumeration<any>;
    public isNamespaceDeclUris(): boolean;
    public reset(): void;
    public processName(param0: string, param1: string[], param2: boolean): string[];
    public getURI(param0: string): string;
}
