import Class from '../../../java/lang/Class';
export default class LogMessage {
    public static class: Class<LogMessage>;
    public toString(): string;
    public getTimestampMillis(): number;
    public getPriority(): number;
    public getMessage(): string;
}
