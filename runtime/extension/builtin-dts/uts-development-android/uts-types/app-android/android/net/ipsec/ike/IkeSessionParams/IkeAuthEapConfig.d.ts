import EapSessionConfig from '../../../../../android/net/eap/EapSessionConfig';
import IkeAuthConfig from '../../../../../android/net/ipsec/ike/IkeSessionParams/IkeAuthConfig';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class IkeAuthEapConfig extends IkeAuthConfig {
    public static class: Class<IkeAuthEapConfig>;
    public constructor();
    public equals(param0: Object): boolean;
    public getEapConfig(): EapSessionConfig;
    public hashCode(): number;
}
