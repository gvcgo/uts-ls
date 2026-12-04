import Description from '../../android/util/EventLogTags/Description';
import Class from '../../java/lang/Class';
import BufferedReader from '../../java/io/BufferedReader';
export default class EventLogTags {
    public static class: Class<EventLogTags>;
    static Description: typeof Description;
    public constructor();
    public constructor(param0: BufferedReader);
    public get(param0: string): Description;
    public get(param0: number): Description;
}
