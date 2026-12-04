import Class from '../../java/lang/Class';
import { MessageLevel } from '../../android/webkit/ConsoleMessage/MessageLevel';
export default class ConsoleMessage {
    public static class: Class<ConsoleMessage>;
    static MessageLevel: typeof MessageLevel;
    public constructor(param0: string, param1: string, param2: number, param3: MessageLevel);
    public lineNumber(): number;
    public messageLevel(): MessageLevel;
    public sourceId(): string;
    public message(): string;
}
