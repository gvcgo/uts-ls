import Bundle from '../../../../android/os/Bundle';
import Class from '../../../../java/lang/Class';
import ContentCaptureContext from '../../../../android/view/contentcapture/ContentCaptureContext';
import LocusId from '../../../../android/content/LocusId';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: LocusId);
    public setExtras(param0: Bundle): Builder;
    public build(): ContentCaptureContext;
}
