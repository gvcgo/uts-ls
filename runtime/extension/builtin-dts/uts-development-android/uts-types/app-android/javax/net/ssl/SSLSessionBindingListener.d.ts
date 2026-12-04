import EventListener from '../../../java/util/EventListener';
import SSLSessionBindingEvent from '../../../javax/net/ssl/SSLSessionBindingEvent';
import Class from '../../../java/lang/Class';
export default interface SSLSessionBindingListener extends EventListener {
    valueBound(param0: SSLSessionBindingEvent): void;
    valueUnbound(param0: SSLSessionBindingEvent): void;
}
