import List from '../../../../java/util/List';
import Class from '../../../../java/lang/Class';
import IkeSessionConnectionInfo from '../../../../android/net/ipsec/ike/IkeSessionConnectionInfo';
import Builder from '../../../../android/net/ipsec/ike/IkeSessionConfiguration/Builder';
export default class IkeSessionConfiguration {
    public static class: Class<IkeSessionConfiguration>;
    public static EXTENSION_TYPE_FRAGMENTATION: number;
    public static EXTENSION_TYPE_MOBIKE: number;
    static Builder: typeof Builder;
    public constructor();
    public getRemoteVendorIds(): List<any>;
    public getIkeSessionConnectionInfo(): IkeSessionConnectionInfo;
    public getRemoteApplicationVersion(): string;
    public isIkeExtensionEnabled(param0: number): boolean;
}
