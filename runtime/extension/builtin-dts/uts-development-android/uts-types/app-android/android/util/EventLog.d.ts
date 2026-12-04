import Collection from '../../java/util/Collection';
import Event from '../../android/util/EventLog/Event';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class EventLog {
    public static class: Class<EventLog>;
    static Event: typeof Event;
    public constructor();
    public static writeEvent(param0: number, param1: number): number;
    public static readEvents(param0: number[], param1: Collection<any>): void;
    public static writeEvent(param0: number, param1: number): number;
    public static writeEvent(param0: number, param1: Object[]): number;
    public static writeEvent(param0: number, param1: number): number;
    public static getTagCode(param0: string): number;
    public static getTagName(param0: number): string;
    public static writeEvent(param0: number, param1: string): number;
}
