import List from '../../../../java/util/List';
import SubscribeDiscoverySession from '../../../../android/net/wifi/aware/SubscribeDiscoverySession';
import Class from '../../../../java/lang/Class';
import PeerHandle from '../../../../android/net/wifi/aware/PeerHandle';
import PublishDiscoverySession from '../../../../android/net/wifi/aware/PublishDiscoverySession';
export default class DiscoverySessionCallback {
    public static class: Class<DiscoverySessionCallback>;
    public constructor();
    public onSessionConfigUpdated(): void;
    public onMessageSendSucceeded(param0: number): void;
    public onServiceLost(param0: PeerHandle, param1: number): void;
    public onSessionConfigFailed(): void;
    public onServiceDiscovered(param0: PeerHandle, param1: number[], param2: List<any>): void;
    public onServiceDiscoveredWithinRange(param0: PeerHandle, param1: number[], param2: List<any>, param3: number): void;
    public onMessageReceived(param0: PeerHandle, param1: number[]): void;
    public onPublishStarted(param0: PublishDiscoverySession): void;
    public onSubscribeStarted(param0: SubscribeDiscoverySession): void;
    public onSessionTerminated(): void;
    public onMessageSendFailed(param0: number): void;
}
