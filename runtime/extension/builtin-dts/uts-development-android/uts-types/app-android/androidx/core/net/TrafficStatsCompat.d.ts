import DatagramSocket from '../../../java/net/DatagramSocket';
import Socket from '../../../java/net/Socket';
import Class from '../../../java/lang/Class';
export default class TrafficStatsCompat {
    public static class: Class<TrafficStatsCompat>;
    public static clearThreadStatsTag(): void;
    public static incrementOperationCount(param0: number, param1: number): void;
    public static untagSocket(param0: Socket): void;
    public static incrementOperationCount(param0: number): void;
    public static getThreadStatsTag(): number;
    public static tagSocket(param0: Socket): void;
    public static tagDatagramSocket(param0: DatagramSocket): void;
    public static untagDatagramSocket(param0: DatagramSocket): void;
    public static setThreadStatsTag(param0: number): void;
}
