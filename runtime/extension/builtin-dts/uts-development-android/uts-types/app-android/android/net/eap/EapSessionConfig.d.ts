import EapMethodConfig from '../../../android/net/eap/EapSessionConfig/EapMethodConfig';
import EapTtlsConfig from '../../../android/net/eap/EapSessionConfig/EapTtlsConfig';
import EapAkaPrimeConfig from '../../../android/net/eap/EapSessionConfig/EapAkaPrimeConfig';
import Builder from '../../../android/net/eap/EapSessionConfig/Builder';
import EapSimConfig from '../../../android/net/eap/EapSessionConfig/EapSimConfig';
import EapMsChapV2Config from '../../../android/net/eap/EapSessionConfig/EapMsChapV2Config';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import EapAkaConfig from '../../../android/net/eap/EapSessionConfig/EapAkaConfig';
export default class EapSessionConfig {
    public static class: Class<EapSessionConfig>;
    static EapSimConfig: typeof EapSimConfig;
    static EapMethodConfig: typeof EapMethodConfig;
    static EapMsChapV2Config: typeof EapMsChapV2Config;
    static Builder: typeof Builder;
    static EapTtlsConfig: typeof EapTtlsConfig;
    static EapAkaConfig: typeof EapAkaConfig;
    static EapAkaPrimeConfig: typeof EapAkaPrimeConfig;
    public constructor();
    public getEapTtlsConfig(): EapTtlsConfig;
    public equals(param0: Object): boolean;
    public getEapAkaConfig(): EapAkaConfig;
    public getEapIdentity(): number[];
    public getEapAkaPrimeConfig(): EapAkaPrimeConfig;
    public getEapMsChapV2Config(): EapMsChapV2Config;
    public getEapSimConfig(): EapSimConfig;
    public hashCode(): number;
}
