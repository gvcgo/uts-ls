import OutputStream from '../../java/io/OutputStream';
import TracingConfig from '../../android/webkit/TracingConfig';
import Executor from '../../java/util/concurrent/Executor';
import Class from '../../java/lang/Class';
export default class TracingController {
    public static class: Class<TracingController>;
    public constructor();
    public isTracing(): boolean;
    public start(param0: TracingConfig): void;
    public stop(param0: OutputStream, param1: Executor): boolean;
    public static getInstance(): TracingController;
}
