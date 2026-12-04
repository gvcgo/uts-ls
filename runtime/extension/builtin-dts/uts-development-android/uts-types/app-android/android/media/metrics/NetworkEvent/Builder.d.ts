import Bundle from '../../../../android/os/Bundle';
import Class from '../../../../java/lang/Class';
import NetworkEvent from '../../../../android/media/metrics/NetworkEvent';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setMetricsBundle(param0: Bundle): Builder;
    public setTimeSinceCreatedMillis(param0: number): Builder;
    public setNetworkType(param0: number): Builder;
    public build(): NetworkEvent;
}
