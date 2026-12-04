import IkeProtocolException from '../../../../../android/net/ipsec/ike/exceptions/IkeProtocolException';
import Class from '../../../../../java/lang/Class';
export default class InvalidSelectorsException extends IkeProtocolException {
    public static class: Class<InvalidSelectorsException>;
    public constructor(param0: number, param1: number[]);
    public getIpSecSpi(): number;
    public getIpSecPacketInfo(): number[];
}
