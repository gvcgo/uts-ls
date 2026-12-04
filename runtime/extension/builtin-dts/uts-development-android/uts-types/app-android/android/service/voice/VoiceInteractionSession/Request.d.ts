import Bundle from '../../../../android/os/Bundle';
import Class from '../../../../java/lang/Class';
export default class Request {
    public static class: Class<Request>;
    public constructor();
    public isActive(): boolean;
    public getCallingPackage(): string;
    public toString(): string;
    public getExtras(): Bundle;
    public getCallingUid(): number;
    public cancel(): void;
}
