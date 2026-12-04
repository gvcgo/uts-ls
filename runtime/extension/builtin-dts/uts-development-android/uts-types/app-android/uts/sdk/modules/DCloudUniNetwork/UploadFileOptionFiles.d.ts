import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class UploadFileOptionFiles extends io.dcloud.uts.UTSObject {
    public static class: Class<UploadFileOptionFiles>;
    public constructor(param0: string, param1: string, param2: Object | undefined);
    public constructor(param0: string, param1: string, param2: Object, param3: number, param4: DefaultConstructorMarker);
    public setName(param0: string): void;
    public setFile(param0: Object | undefined): void;
    public getUri(): string;
    public getName(): string;
    public setUri(param0: string): void;
    public getFile(): Object | undefined;
}
