import ParagraphStyle from '../../../android/text/style/ParagraphStyle';
import Standard from '../../../android/text/style/TabStopSpan/Standard';
import Class from '../../../java/lang/Class';
export default interface TabStopSpan extends ParagraphStyle {
    static Standard: typeof Standard;
    getTabStop(): number;
}
