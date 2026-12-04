import IkeProtocolException from '../../../../../android/net/ipsec/ike/exceptions/IkeProtocolException';
import Class from '../../../../../java/lang/Class';
export default class InvalidMajorVersionException extends IkeProtocolException {
    public static class: Class<InvalidMajorVersionException>;
    public constructor(param0: number);
    public getMajorVersion(): number;
}
