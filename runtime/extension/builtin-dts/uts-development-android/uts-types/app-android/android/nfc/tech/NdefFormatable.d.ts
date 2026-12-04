import Tag from '../../../android/nfc/Tag';
import Class from '../../../java/lang/Class';
import TagTechnology from '../../../android/nfc/tech/TagTechnology';
import NdefMessage from '../../../android/nfc/NdefMessage';
export default class NdefFormatable implements TagTechnology {
    public static class: Class<NdefFormatable>;
    public constructor();
    public isConnected(): boolean;
    public getTag(): Tag;
    public close(): void;
    public format(param0: NdefMessage): void;
    public connect(): void;
    public formatReadOnly(param0: NdefMessage): void;
    public static get(param0: Tag): NdefFormatable;
}
