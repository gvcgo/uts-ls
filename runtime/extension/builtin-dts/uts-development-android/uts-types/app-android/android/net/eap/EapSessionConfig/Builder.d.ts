import X509Certificate from '../../../../java/security/cert/X509Certificate';
import EapSessionConfig from '../../../../android/net/eap/EapSessionConfig';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setEapSimConfig(param0: number, param1: number): Builder;
    public setEapAkaPrimeConfig(param0: number, param1: number, param2: string, param3: boolean): Builder;
    public setEapMsChapV2Config(param0: string, param1: string): Builder;
    public setEapAkaConfig(param0: number, param1: number): Builder;
    public build(): EapSessionConfig;
    public setEapIdentity(param0: number[]): Builder;
    public setEapTtlsConfig(param0: X509Certificate, param1: EapSessionConfig): Builder;
}
