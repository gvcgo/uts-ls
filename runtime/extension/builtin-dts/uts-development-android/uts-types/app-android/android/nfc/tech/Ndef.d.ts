import Tag from '../../../android/nfc/Tag';
import Class from '../../../java/lang/Class';
import TagTechnology from '../../../android/nfc/tech/TagTechnology';
import NdefMessage from '../../../android/nfc/NdefMessage';
export default class Ndef implements TagTechnology {
    public static class: Class<Ndef>;
    public static MIFARE_CLASSIC: string;
    public static NFC_FORUM_TYPE_1: string;
    public static NFC_FORUM_TYPE_2: string;
    public static NFC_FORUM_TYPE_4: string;
    public static NFC_FORUM_TYPE_3: string;
    public constructor();
    public writeNdefMessage(param0: NdefMessage): void;
    public getType(): string;
    public isWritable(): boolean;
    public getCachedNdefMessage(): NdefMessage;
    public getNdefMessage(): NdefMessage;
    public getMaxSize(): number;
    public close(): void;
    public isConnected(): boolean;
    public getTag(): Tag;
    public makeReadOnly(): boolean;
    public canMakeReadOnly(): boolean;
    public connect(): void;
    public static get(param0: Tag): Ndef;
}
