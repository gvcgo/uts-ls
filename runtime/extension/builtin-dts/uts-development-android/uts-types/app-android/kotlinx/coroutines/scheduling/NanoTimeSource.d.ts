import SchedulerTimeSource from '../../../kotlinx/coroutines/scheduling/SchedulerTimeSource';
import Class from '../../../java/lang/Class';
export default class NanoTimeSource extends SchedulerTimeSource {
    public static class: Class<NanoTimeSource>;
    public static INSTANCE: NanoTimeSource;
    public static nanoTime(): number;
}
