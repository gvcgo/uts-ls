import EventListener from '../../java/util/EventListener';
import Class from '../../java/lang/Class';
export default class EventListenerProxy<T> implements EventListener {
    public static class: Class<EventListenerProxy<any>>;
    public constructor(param0: EventListener);
    public getListener(): EventListener;
}
