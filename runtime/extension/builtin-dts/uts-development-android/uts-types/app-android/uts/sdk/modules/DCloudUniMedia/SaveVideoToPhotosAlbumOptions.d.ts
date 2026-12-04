import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
export default class SaveVideoToPhotosAlbumOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<SaveVideoToPhotosAlbumOptions>;
    public constructor(param0: string, param1: Function1<any> | undefined, param2: Function1<any> | undefined, param3: Function1<any> | undefined);
    public constructor(param0: string, param1: Function1<any>, param2: Function1<any>, param3: Function1<any>, param4: number, param5: DefaultConstructorMarker);
    public setComplete(param0: Function1<any> | undefined): void;
    public setFilePath(param0: string): void;
    public getFilePath(): string;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
    public setSuccess(param0: Function1<any> | undefined): void;
}
