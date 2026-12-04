import Class from '../../../java/lang/Class';
import Timeout from '../../../dc/squareup/okio/Timeout';
export default class PushableTimeout extends Timeout {
    public static class: Class<PushableTimeout>;
    public constructor();
    public push(param0: Timeout): void;
    public pop(): void;
}
