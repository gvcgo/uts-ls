import Bundle from '../../../../android/os/Bundle';
import InlinePresentationSpec from '../../../../android/widget/inline/InlinePresentationSpec';
import Class from '../../../../java/lang/Class';
import Size from '../../../../android/util/Size';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Size, param1: Size);
    public setStyle(param0: Bundle): Builder;
    public build(): InlinePresentationSpec;
}
