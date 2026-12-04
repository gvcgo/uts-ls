import Class from '../../java/lang/Class';
export default class PlatformVpnProfile {
    public static class: Class<PlatformVpnProfile>;
    public static TYPE_IKEV2_IPSEC_USER_PASS: number;
    public static TYPE_IKEV2_IPSEC_PSK: number;
    public static TYPE_IKEV2_IPSEC_RSA: number;
    public constructor();
    public getTypeString(): string;
    public getType(): number;
}
