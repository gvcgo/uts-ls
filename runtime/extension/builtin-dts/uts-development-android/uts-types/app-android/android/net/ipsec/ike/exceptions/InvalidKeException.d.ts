import IkeProtocolException from '../../../../../android/net/ipsec/ike/exceptions/IkeProtocolException';
import Class from '../../../../../java/lang/Class';
export default class InvalidKeException extends IkeProtocolException {
    public static class: Class<InvalidKeException>;
    public constructor(param0: number);
    public getDhGroup(): number;
}
