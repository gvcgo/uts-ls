import Class from '../../../../../java/lang/Class';
import IkeSessionConnectionInfo from '../../../../../android/net/ipsec/ike/IkeSessionConnectionInfo';
import IkeSessionConfiguration from '../../../../../android/net/ipsec/ike/IkeSessionConfiguration';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: IkeSessionConnectionInfo);
    public setRemoteApplicationVersion(param0: string): Builder;
    public build(): IkeSessionConfiguration;
    public clearIkeExtensions(): Builder;
    public clearRemoteVendorIds(): Builder;
    public addRemoteVendorId(param0: number[]): Builder;
    public clearRemoteApplicationVersion(): Builder;
    public addIkeExtension(param0: number): Builder;
}
