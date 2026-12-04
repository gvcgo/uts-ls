import Bundle from '../../../android/os/Bundle';
import Class from '../../../java/lang/Class';
export default class Event {
    public static class: Class<Event>;
    public constructor();
    public getTimeSinceCreatedMillis(): number;
    public getMetricsBundle(): Bundle;
}
