import { TimeUnit } from '../../java/util/concurrent/TimeUnit';
import OutputStream from '../../java/io/OutputStream';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class Process {
    public static class: Class<Process>;
    public constructor();
    public destroyForcibly(): Process;
    public waitFor(param0: number, param1: TimeUnit): boolean;
    public destroy(): void;
    public getErrorStream(): InputStream;
    public isAlive(): boolean;
    public waitFor(): number;
    public exitValue(): number;
    public getOutputStream(): OutputStream;
    public getInputStream(): InputStream;
}
