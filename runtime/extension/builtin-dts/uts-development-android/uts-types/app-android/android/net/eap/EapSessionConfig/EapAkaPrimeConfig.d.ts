import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import EapAkaConfig from '../../../../android/net/eap/EapSessionConfig/EapAkaConfig';
export default class EapAkaPrimeConfig extends EapAkaConfig {
    public static class: Class<EapAkaPrimeConfig>;
    public constructor();
    public allowsMismatchedNetworkNames(): boolean;
    public equals(param0: Object): boolean;
    public getNetworkName(): string;
    public hashCode(): number;
}
