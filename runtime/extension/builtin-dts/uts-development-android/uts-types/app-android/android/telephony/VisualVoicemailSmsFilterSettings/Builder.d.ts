import List from '../../../java/util/List';
import VisualVoicemailSmsFilterSettings from '../../../android/telephony/VisualVoicemailSmsFilterSettings';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setClientPrefix(param0: string): Builder;
    public setOriginatingNumbers(param0: List<any>): Builder;
    public setDestinationPort(param0: number): Builder;
    public build(): VisualVoicemailSmsFilterSettings;
}
