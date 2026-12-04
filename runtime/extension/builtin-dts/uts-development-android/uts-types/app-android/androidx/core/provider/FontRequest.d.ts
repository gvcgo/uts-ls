import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default class FontRequest {
    public static class: Class<FontRequest>;
    public constructor(param0: string, param1: string, param2: string, param3: List<any>);
    public constructor(param0: string, param1: string, param2: string, param3: number);
    public getId(): string;
    public toString(): string;
    public getIdentifier(): string;
    public getProviderAuthority(): string;
    public getCertificates(): List<any>;
    public getProviderPackage(): string;
    public getQuery(): string;
    public getCertificatesArrayResId(): number;
}
