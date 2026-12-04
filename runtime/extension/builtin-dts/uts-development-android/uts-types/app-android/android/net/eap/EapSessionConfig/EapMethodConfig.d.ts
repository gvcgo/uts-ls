import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class EapMethodConfig {
    public static class: Class<EapMethodConfig>;
    public static EAP_TYPE_MSCHAP_V2: number;
    public static EAP_TYPE_SIM: number;
    public static EAP_TYPE_AKA: number;
    public static EAP_TYPE_AKA_PRIME: number;
    public static EAP_TYPE_TTLS: number;
    public constructor();
    public equals(param0: Object): boolean;
    public getMethodType(): number;
    public hashCode(): number;
}
