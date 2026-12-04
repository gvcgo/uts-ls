import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default class MbmsStreamingSessionCallback {
    public static class: Class<MbmsStreamingSessionCallback>;
    public constructor();
    public onStreamingServicesUpdated(param0: List<any>): void;
    public onMiddlewareReady(): void;
    public onError(param0: number, param1: string): void;
}
