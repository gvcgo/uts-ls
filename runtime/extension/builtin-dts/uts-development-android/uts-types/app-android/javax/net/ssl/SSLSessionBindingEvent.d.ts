import SSLSession from '../../../javax/net/ssl/SSLSession';
import Class from '../../../java/lang/Class';
import EventObject from '../../../java/util/EventObject';
export default class SSLSessionBindingEvent extends EventObject {
    public static class: Class<SSLSessionBindingEvent>;
    public constructor(param0: SSLSession, param1: string);
    public getName(): string;
    public getSession(): SSLSession;
}
