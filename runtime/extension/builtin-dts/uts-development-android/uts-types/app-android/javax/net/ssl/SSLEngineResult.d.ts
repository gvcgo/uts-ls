import { HandshakeStatus } from '../../../javax/net/ssl/SSLEngineResult/HandshakeStatus';
import { Status } from '../../../javax/net/ssl/SSLEngineResult/Status';
import Class from '../../../java/lang/Class';
export default class SSLEngineResult {
    public static class: Class<SSLEngineResult>;
    static Status: typeof Status;
    static HandshakeStatus: typeof HandshakeStatus;
    public constructor(param0: Status, param1: HandshakeStatus, param2: number, param3: number);
    public toString(): string;
    public bytesConsumed(): number;
    public bytesProduced(): number;
    public getHandshakeStatus(): HandshakeStatus;
    public getStatus(): Status;
}
