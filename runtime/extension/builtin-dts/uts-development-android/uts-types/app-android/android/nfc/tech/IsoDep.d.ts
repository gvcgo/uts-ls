import Tag from '../../../android/nfc/Tag';
import Class from '../../../java/lang/Class';
import TagTechnology from '../../../android/nfc/tech/TagTechnology';
export default class IsoDep implements TagTechnology {
    public static class: Class<IsoDep>;
    public constructor();
    public transceive(param0: number[]): number[];
    public getTimeout(): number;
    public getHistoricalBytes(): number[];
    public close(): void;
    public isConnected(): boolean;
    public getTag(): Tag;
    public getMaxTransceiveLength(): number;
    public getHiLayerResponse(): number[];
    public isExtendedLengthApduSupported(): boolean;
    public setTimeout(param0: number): void;
    public connect(): void;
    public static get(param0: Tag): IsoDep;
}
